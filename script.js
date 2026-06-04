const translations = {
    ar: {
        title: "موسيقاتي",
        home: "الرئيسية",
        store: "المتجر",
        gifts: "الهدايا",
        offers: "العروض",
        about: "من نحن",
        contact: "تواصل معنا",
        cart: "السلة",
        addToCart: "إضافة للسلة",
        total: "المجموع",
        checkout: "إتمام الشراء",
        maintenance: "خدمة الصيانة",
        maintenanceDesc: "نقدم خدمات صيانة احترافية لجميع الآلات الموسيقية.",
        products: "منتجاتنا",
        phone: "الهاتف: 0778623538",
        email: "الإيميل: ibrahembaniyounis@gmail.com",
        dark: "وضع داكن",
        light: "وضع فاتح",
        lang: "English",
        emptyCart: "السلة فارغة",
        name: "الاسم",
        message: "الرسالة",
        send: "إرسال",
        maintenanceTitle: "صيانة الآلات",
        aboutText: "متجر موسيقاتي هو الرائد في بيع الآلات الموسيقية في الأردن، نسعى لتقديم أفضل جودة لعملائنا."
    },
    en: {
        title: "MOSIQATI",
        home: "Home",
        store: "Store",
        gifts: "Gifts",
        offers: "Offers",
        about: "About Us",
        contact: "Contact Us",
        cart: "Cart",
        addToCart: "Add to Cart",
        total: "Total",
        checkout: "Checkout",
        maintenance: "Maintenance Service",
        maintenanceDesc: "We provide professional maintenance services for all musical instruments.",
        products: "Our Products",
        phone: "Phone: 0778623538",
        email: "Email: ibrahembaniyounis@gmail.com",
        dark: "Dark Mode",
        light: "Light Mode",
        lang: "العربية",
        emptyCart: "Cart is empty",
        name: "Name",
        message: "Message",
        send: "Send",
        maintenanceTitle: "Instrument Maintenance",
        aboutText: "Mosiqati Store is the leader in selling musical instruments in Jordan, striving to provide the best quality to our customers."
    }
};

let currentLang = localStorage.getItem('lang') || 'ar';
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateContent() {
    document.body.className = currentLang;
    document.querySelectorAll('[data-key]').forEach(elem => {
        const key = elem.getAttribute('data-key');
        if (translations[currentLang][key]) {
            if (elem.tagName === 'INPUT' || elem.tagName === 'TEXTAREA') {
                elem.placeholder = translations[currentLang][key];
            } else {
                elem.textContent = translations[currentLang][key];
            }
        }
    });
    updateCartUI();
}

function toggleLang() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('lang', currentLang);
    updateContent();
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

function addToCart(name, price) {
    cart.push({ name, price });
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
}

function checkout() {
    if (cart.length === 0) {
        alert(translations[currentLang].emptyCart);
        return;
    }
    const message = currentLang === 'ar' ? 'شكراً لطلبك، سيتم التواصل معك قريباً' : 'Thank you for your order, we will contact you soon';
    alert(message);
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
    toggleCart();
}

function updateCartUI() {
    const cartList = document.getElementById('cart-items');
    if (!cartList) return;
    
    cartList.innerHTML = '';
    let total = 0;
    
    if (cart.length === 0) {
        const li = document.createElement('li');
        li.textContent = translations[currentLang].emptyCart;
        cartList.appendChild(li);
    } else {
        cart.forEach((item, index) => {
            total += item.price;
            const li = document.createElement('li');
            li.className = 'cart-item';
            const removeText = currentLang === 'ar' ? 'حذف' : 'Remove';
            li.innerHTML = `
                <div style="display:flex; flex-direction:column; gap:5px;">
                    <span style="font-weight:bold;">${item.name}</span>
                    <span>${item.price} JD</span>
                </div>
                <button onclick="removeFromCart(${index})" style="background:#ff4444; color:white; border:none; padding:2px 8px; border-radius:4px; cursor:pointer; font-size:0.8rem;">${removeText}</button>
            `;
            cartList.appendChild(li);
        });
    }
    
    document.getElementById('cart-total').textContent = `${translations[currentLang].total}: ${total} JD`;
}

function toggleCart() {
    const cartEl = document.getElementById('cart-container');
    cartEl.style.display = cartEl.style.display === 'block' ? 'none' : 'block';
}

document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateContent();
});
