let items = [
    { id : 1, title : "TypeScript basic types", category: "ts", done: false},
    { id : 2, title : "Javascript function remind", category: "js", done: true},
    { id : 3, title : "Read Node files", category: "node", done: false},    
]


for (let item of items) {
    console.log(item);
}

items.forEach(item => {
    console.log(item);
});

console.log("total count : ", items.length);