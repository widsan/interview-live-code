function AdvanceExample(str, s) {
    let arr = [...str];
    const res = arr.filter((a) => a == s)
    return res.length == 1 ? true : false
}

s = "The quick brown fox jumps over the lazy dog"
console.log('Advince Example :', AdvanceExample(s, 's'));

s1 = "AbCdEfGhIjKlM zyx wpqr ston v"
console.log('Advince Example :', AdvanceExample(s1, 's'));

s2 = "This is not a pangram"
console.log('Advince Example :', AdvanceExample(s2, 's'));

