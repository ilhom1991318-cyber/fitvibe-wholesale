function convertToReadable(number, fixedRoom=0) {

    if(fixedRoom > 0){
        if(String(number).includes('.')){
            number = number.toFixed(fixedRoom)
        }
    }
    function isFloat(n) {
        return Number(n) === n && n % 1 !== 0;
    }

    let newValue
    if (isFloat(Number(number))) {
        newValue = number.toString().split(".")
        newValue[0] = newValue[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ");
        newValue = newValue.join('.')
    } else {
        newValue = number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")
    }

    return newValue
}

export default {
    convertToReadable,
}
