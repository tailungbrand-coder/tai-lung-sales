const orders = {
    openModal() { document.getElementById('order-modal').style.display = 'flex'; },
    closeModal() { 
        document.getElementById('order-modal').style.display = 'none';
        document.getElementById('order-form').reset();
    },

    saveOrder(e) {
        e.preventDefault();
        const newOrder = {
            id: 'TL-' + Math.floor(Math.random() * 100000),
            customer: document.getElementById('order-customer').value.trim(),
            phone: document.getElementById('order-phone').value,
            products: document.getElementById('order-products').value,
            total: Number(document.getElementById('order-total').value),
            paid: Number(document.getElementById('order-paid').value),
            status: document.getElementById('order-status').value,
            notes: document.getElementById('order-notes').value,
            date: new Date().toLocaleDateString('ar-EG')
        };

        app.data.orders.push(newOrder);
        app.saveData();
        app.showToast('تم حفظ الأوردر بنجاح');
        this.renderTable();
        this.closeModal();
    },

    deleteOrder(id) {
        if(confirm('تحذير: سيتم حذف الأوردر والتأثير على حساب العميل! هل أنت متأكد؟')) {
            app.data.orders = app.data.orders.filter(o => o.id !== id);
            app.saveData();
            this.renderTable();
            app.showToast('تم الحذف بنجاح');
        }
    },

    getBadgeClass(status) {
        if(status.includes('تجهيز')) return 'prep';
        if(status.includes('شحن')) return 'shipping';
        return 'delivered';
    },

    renderTable() {
        const tbody = document.querySelector('#orders-table tbody');
        tbody.innerHTML = '';
        
        app.data.orders.slice().reverse().forEach(ord => {
            const due = ord.total - ord.paid;
            tbody.innerHTML += `
                <tr>
                    <td><strong>${ord.id}</strong></td>
                    <td>${ord.date}</td>
                    <td>${ord.customer}</td>
                    <td>${ord.total.toLocaleString()}</td>
                    <td><span style="color:#27ae60">${ord.paid.toLocaleString()}</span></td>
                    <td><span style="color:#e74c3c">${due.toLocaleString()}</span></td>
                    <td><span class="badge ${this.getBadgeClass(ord.status)}">${ord.status}</span></td>
                    <td style="max-width: 150px; overflow: hidden; text-overflow: ellipsis;" title="${ord.notes}">${ord.notes || '-'}</td>
                    <td class="no-print">
                        <button onclick="orders.deleteOrder('${ord.id}')" style="color: red; border:none; background:none; cursor:pointer; font-weight:bold;">حذف</button>
                    </td>
                </tr>
            `;
        });
    }
};