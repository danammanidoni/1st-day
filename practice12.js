let first=0
let second=1
for(let i=1; i<=10; i++){
    console.log(first)
    let next=first+second
    first=second
    second=next
}

let sum=0
for(let i=1; i<=10; i++){
    sum=sum+i
    console.log(sum)
}