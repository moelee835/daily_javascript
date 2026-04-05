# Day1 note
## todo
| 항목    | 내용                                      |
| ----- | --------------------------------------- |
| 오늘 목표 | JS로 study item 3개를 배열에 넣고 출력            |
| 구현 파일 | `index.js`                              |
| 필수 필드 | `id`, `title`, `category`, `done`       |
| 제출 기준 | `node index.js` 실행 시 3개 항목이 배열로 출력      |
| 추가 과제 | `console.log("총 개수:", items.length)` 출력 |


### index.js?
basic entry file.

when run `node .` in terminal, Node.js finds "main" in package.json, if it doesn't exist it will find index.js internally
```js
node .
```

So, index.js has the role as a entry point.

furthermore, index.js makes a file a module. so, we can use the index.js just import a parent package of index.js

```js
import something from './utils'
```
it refers index.js interneally

npm structure will be like below
```
my-package/
    index.js
    package.json
```

and users can use those files in the way below

```js
import myPakcage from 'my-package';
```