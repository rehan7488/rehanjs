let a =1
let z =2

console.log(a)
console.log(z)

for(let i = 1; i <= 4; i++) {
    let next = a + z;

    console.log(next);

    a = z;
    z = next;

}