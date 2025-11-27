document.getElementById('addProductForm').addEventListener('submit', async function (e) {
    e.preventDefault();
    const form = e.target;
    const data = {
        name: form.name.value.trim(),
        company: form.company.value.trim(),
        price: form.price.value.trim(),
        masp: form.masp.value.trim(),
        img: form.img.value.trim(),
    };
    try {
        const detailText = form.detail.value.trim();
        if (detailText) {
            try { data.detail = JSON.parse(detailText); } catch (err) { data.detail = { note: detailText }; }
        } else {
            data.detail = {};
        }

        const res = await fetch('/admin/add-product', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        const j = await res.json();
        document.getElementById('msg').textContent = JSON.stringify(j);
    } catch (err) {
        document.getElementById('msg').textContent = 'Lỗi gửi yêu cầu: ' + err;
    }
});
