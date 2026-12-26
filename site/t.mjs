import {unified} from 'unified'; import remarkParse from 'remark-parse'; import remarkMath from 'remark-math'; import remarkRehype from 'remark-rehype';
const md = '$$\nx^2\n$$\n\n$$E=mc^2$$\n\n$a$';
const p = unified().use(remarkParse).use(remarkMath,{singleDollarTextMath:true});
const tree = p.parse(md);
console.log(JSON.stringify(tree.children,null,1).slice(0,1200));
