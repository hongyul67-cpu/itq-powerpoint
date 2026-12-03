# ITQ 파워포인트 — 교재 기출 세트(sets/*.js) → 암호화(sets.enc)
#
#   python build_lock.py
#
# 왜 이렇게 하나:
#   정적 호스팅(GitHub Pages)에서는 "화면에 비밀번호 입력칸"만 두면 보호가 전혀 안 된다.
#   데이터 .js 주소를 직접 치면 그대로 받아지기 때문이다.
#   그래서 파일 자체를 AES-GCM 으로 실제 암호화해 올리고, 브라우저에서 WebCrypto 로 푼다.
#   (본보기: 신재생에너지 마스터/build_lock.py — 구조를 그대로 따랐다)
#
# ⚠️ 이 도구는 **기출 세트 탭 하나만** 잠근다.
#   배우기·연습·실습 세트·종합시험·오답노트는 앞 세션이 직접 쓴 것이라 저작물이 아니고,
#   거기까지 잠그면 학생이 암호 없이는 아무것도 못 연다. 그래서 그쪽은 공개로 둔다.
#
# 암호가 두 종류인 이유 (수업용):
#   교사용 - 문구형, 만료 없음. 열면 그 주 학생 코드가 화면에 나온다.
#   학생용 - 8자리 숫자, 그 주 월요일 ~ 다음 월요일 7일만.
#   본문은 임의의 내용키(CK)로 한 번 암호화하고, CK 를 암호마다 따로 감싼다.
#   감싼 것들은 순서를 섞어 어느 것이 교사용인지 알 수 없다.
#
#   시크릿·기준일·접두어는 _weekly/secret.json 에 모아 두고 모든 도구가 함께 쓴다.
#   ⚠️ secret.json 은 절대 고치지 말 것 — 고치면 도구 50개의 학생 코드가 전부 바뀐다.
#
# 주의: 평문 sets/*.js · img/*.jpg 는 .gitignore 에 있다. 절대 커밋하지 말 것.
import io, os, re, json, gzip, base64, argparse, sys, secrets
from datetime import date
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(os.path.dirname(HERE), "_weekly"))
import weekly                                   # 도구 공용 주간 코드
OUT = os.path.join(HERE, "sets.enc")
ITER = 200_000


def extract_json():
    """sets_book.js(= sets/*.js 를 모으는 조립기)를 node 로 평가해 JSON 으로 만든다."""
    import subprocess, tempfile
    driver = ("const sets = require('./sets_book.js');\n"
              "process.stdout.write(JSON.stringify({v:1, sets:sets}));\n")
    with tempfile.NamedTemporaryFile("w", suffix=".js", dir=HERE, delete=False, encoding="utf-8") as f:
        f.write(driver); tmp = f.name
    try:
        r = subprocess.run(["node", tmp], capture_output=True, text=True,
                           encoding="utf-8", cwd=HERE)
        if r.returncode:
            raise SystemExit("node 평가 실패:\n" + r.stderr)
        return r.stdout
    finally:
        os.remove(tmp)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--pw", help="교사용 암호. 생략하면 _weekly/secret.json 의 teacher_pw 를 쓴다")
    a = ap.parse_args()

    cfg = weekly.load()
    if not a.pw:
        a.pw = cfg.get("teacher_pw")
        if not a.pw:
            raise SystemExit("교사용 암호가 없습니다 - _weekly/secret.json 의 teacher_pw 를 확인하세요")
    start = date.fromisoformat(cfg["epoch"])
    nweeks = cfg["weeks"]

    payload = extract_json()
    data = json.loads(payload)
    sets = data["sets"]
    if not sets:
        raise SystemExit("sets/ 가 비어 있습니다. 먼저 전사하세요.")
    raw = payload.encode("utf-8")
    gz = gzip.compress(raw, 9)

    # 1) 본문을 임의의 내용키(CK)로 한 번만 암호화
    CK = secrets.token_bytes(32)
    nonce = secrets.token_bytes(12)
    body = nonce + AESGCM(CK).encrypt(nonce, gz, None)

    # 2) 암호마다 CK 를 감싼다 (salt 를 공유해 해제 시 PBKDF2 는 딱 1회)
    salt = secrets.token_bytes(16)
    MASTER = base64.b64decode(cfg["secret"])             # 도구 공용 - 새로 만들지 않는다

    def derive(p):
        return PBKDF2HMAC(algorithm=hashes.SHA256(), length=32,
                          salt=salt, iterations=ITER).derive(p.encode("utf-8"))

    def wrap(p, info):
        iv = secrets.token_bytes(12)
        blob = AESGCM(derive(p)).encrypt(iv, json.dumps(info).encode("utf-8"), None)
        return {"iv": base64.b64encode(iv).decode(),
                "blob": base64.b64encode(blob).decode()}

    ck_b64 = base64.b64encode(CK).decode()
    keys = [wrap(a.pw, {"ck": ck_b64, "exp": None, "role": "teacher", "label": "교사용",
                        "ms": base64.b64encode(MASTER).decode(),
                        "epoch": start.isoformat(), "weeks": nweeks,
                        "prefix": cfg["prefix"]})]

    print("  키 감싸기 교사용 1개 + 학생용 %d주치 ..." % nweeks, end="", flush=True)
    sheet = weekly.weeks(cfg)
    for n, d0, d1, c in sheet:
        keys.append(wrap(c, {"ck": ck_b64, "nbf": d0.isoformat(), "exp": d1.isoformat(),
                             "role": "student", "label": d0.isoformat()}))
    sems = weekly.teacher_sems(cfg)                      # 학기 교사 코드 — 시크릿 없이 그 학기 학생 코드 표만
    for c, info in sems:
        keys.append(wrap(c, dict(info, ck=ck_b64)))
    print(" 완료 (+ 학기 교사 코드 %d학기 %s ~ %s)" % (len(sems), sems[0][1]["sem"], sems[-1][1]["sem"]))
    secrets.SystemRandom().shuffle(keys)                 # 어느 것이 교사용인지 감춘다

    # 3) 교재 그림(≪출력형태≫)도 같은 내용키로 잠근다. img/*.jpg -> enc/*.jpg.enc
    #
    #    ⚠️ 캐시 함정 — 다시 빌드하면 CK 가 새로 생기는데, 브라우저가 옛 .enc 를
    #    캐시에서 꺼내 쓰면 복호화가 조용히 실패해 그림이 빈 칸으로만 보인다.
    #    그래서 빌드마다 표식(build)을 sets.enc 에 넣고, 화면은 ?b=<표식> 을 붙여 받는다.
    build_id = secrets.token_hex(4)
    src_dir = os.path.join(HERE, "img")
    out_dir = os.path.join(HERE, "enc")
    if os.path.isdir(out_dir):
        for f in os.listdir(out_dir):
            os.remove(os.path.join(out_dir, f))
    else:
        os.makedirs(out_dir)
    nimg = 0
    if os.path.isdir(src_dir):
        for name in sorted(os.listdir(src_dir)):
            raw_img = io.open(os.path.join(src_dir, name), "rb").read()
            iv = secrets.token_bytes(12)
            io.open(os.path.join(out_dir, name + ".enc"), "wb").write(
                iv + AESGCM(CK).encrypt(iv, raw_img, None))
            nimg += 1

    ntask = sum(len(s["tasks"]) for s in sets)
    io.open(OUT, "w", encoding="utf-8").write(json.dumps({
        "v": 1, "cipher": "AES-GCM", "gz": True,
        "rounds": len(sets), "tasks": ntask,
        "build": build_id, "imgs": nimg,
        "kdf": {"name": "PBKDF2", "hash": "SHA-256", "iter": ITER,
                "salt": base64.b64encode(salt).decode()},
        "data": base64.b64encode(body).decode(),
        "keys": keys,
    }))

    # 화면이 부르는 주소에도 표식을 박는다(옛 index.html 캐시 방지)
    fp = os.path.join(HERE, "index.html")
    if os.path.exists(fp):
        html = io.open(fp, encoding="utf-8").read()
        fixed = re.sub(r'(<body[^>]*data-build=")[^"]*(")', r'\g<1>' + build_id + r'\g<2>', html)
        if fixed != html:
            io.open(fp, "w", encoding="utf-8").write(fixed)

    cur = weekly.this_week(cfg)
    print("  회차 %d개 · 파트 %d개 · 원본 %dKB -> gzip %dKB -> sets.enc %dKB"
          % (len(sets), ntask, len(raw) // 1024, len(gz) // 1024, os.path.getsize(OUT) // 1024))
    print("  출력형태 그림 %d장 -> enc/*.enc  (빌드 표식 %s)" % (nimg, build_id))
    print("")
    print("  교사용 암호 : %s   (만료 없음)" % a.pw)
    print("  학생 코드   : %d주치  %s ~ %s  (도구 공용)" % (nweeks, start, sheet[-1][2]))
    if cur:
        print("  이번 주 코드: %s %s   (%s ~ %s)" % (cur[3][:4], cur[3][4:], cur[1], cur[2]))


if __name__ == "__main__":
    main()
