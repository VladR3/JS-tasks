// https://www.codewars.com/kata/54bf1c2cd5b56cc47f0007a1/train/javascript

function duplicateCount(text){
    const arr = text.toLowerCase().split('');

    const count = arr.reduce((acc, cur, idx, array) => {
        if(arr.filter((item) => item === cur).length > 1 && array.indexOf(cur) === idx){
            acc++;
        }
        return acc;
    }, 0);

    return count;
}