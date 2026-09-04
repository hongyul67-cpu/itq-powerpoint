/* sets/ 의 회차 파일을 모아 하나로 — 이 파일만 커밋한다(내용은 없다).
   평문 회차는 sets/ 안에 있고 .gitignore 대상이다.
   build_lock.py 가 이 파일을 읽어 sets.enc 를 굽는다. */
const fs = require('fs'), path = require('path');
const D = path.join(__dirname, 'sets');
module.exports = fs.existsSync(D)
  ? fs.readdirSync(D).filter(f => f.endsWith('.js')).sort()
      .map(f => require(path.join(D, f)))
  : [];
