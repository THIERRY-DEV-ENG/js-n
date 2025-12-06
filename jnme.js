function reverseString(str) {
    return str.split('').reverse().join('');
}

function isPalindrome(str) {
    const clean = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    return clean === clean.split('').reverse().join('');
}

function countVowels(str) {
    const vowels = 'aeiou';
    return str.toLowerCase().split('')
               .filter(char => vowels.includes(char)).length;
}