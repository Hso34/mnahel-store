function orderProduct(product) {
    const phone = '967700000000';

    const message = `مرحباً، أريد طلب المنتج التالي: ${product}`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(url, '_blank');
}