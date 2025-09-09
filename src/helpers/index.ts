import get from "lodash/get";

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

function calcProductPriceAndSalePrice(item){
    const currentTimestamp = Math.floor(Date.now() / 1000);
    const quantity = get(item, 'product.quantity');
    const promotion_group = get(item, "product.promotion_group") || { status: 0 };
    const promotion_group_percent = Number(
        get(item, "product.promotion_group.percent", 0)
    );
    const is_active_promotion_group =
        promotion_group.status === 1 &&
        promotion_group.start_date < currentTimestamp &&
        promotion_group.end_date > currentTimestamp;

    const price = get(item, "product.price") ? Number(item.product.price) : 0;


    return {
        price: price,
        salePrice: is_active_promotion_group ? ((price * promotion_group_percent) / 100) : 0,
        percent: promotion_group_percent,
        hasSale: quantity > 0 ? is_active_promotion_group : false
    }
}
const formatDate = (timestamp=null, format="DD-MM-YYYY") => {
    const date = new Date(timestamp * 1000);

    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
    const year = date.getFullYear();

    return `${day}.${month}.${year}`
};



export default {
    convertToReadable,
    calcProductPriceAndSalePrice,
    formatDate
}
