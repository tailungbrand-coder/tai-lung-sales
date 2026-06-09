const returnsApp = {
    openModal() { document.getElementById('return-modal').style.display = 'flex'; },
    closeModal() { 
        document.getElementById('return-modal').style.display = 'none';
        document.getElementById('return-form').reset();
    },

    saveReturn(e) {
        e.preventDefault();
        const newReturn = {
            id: 'RT-' + Math.floor(Math.random() * 100000),
            customer: document.getElementById('return-customer').value.trim(),
            products: document.getElementById('return-products').value,
            total: Number(document.getElementById('return-total').value),
            notes: document.getElementById('return-notes').value,
            date: new Date().toLocaleDateString('ar-EG')
        };

        app.data.returns.push(newReturn);
        app.saveData();
        app.showToast('تم تسجيل المرتجع وخصم القيمة من حساب العميل');
        this.renderTable();
        this.closeModal();
    },

    deleteReturn(id) {
        if(confirm('هل أنت متأكد من حذف هذا المرتجع؟ (سيتم إرجاع المبلغ لمديونية العميل)')) {
            app.data.returns = app.data.returns.filter(r => r.id !== id);
            app.saveData();
            this.renderTable();
            app.showToast('تم حذف المرتجع بنجاح');
        }
    },

    renderTable() {
        const tbody = document.querySelector('#returns-table tbody');
        tbody.innerHTML = '';
        
        app.data.returns.slice().reverse().forEach(ret => {
            tbody.innerHTML += `
                <tr>
                    <td><strong>${ret.id}</strong></td>
                    <td>${ret.date}</td>
                    <td>${ret.customer}</td>
                    <td>${ret.products}</td>
                    <td style="color:#e74c3c; font-weight:bold;">${ret.total.toLocaleString()} ج.م</td>
                    <td>${ret.notes || '-'}</td>
                    <td class="no-print">
                        <button onclick="returnsApp.deleteReturn('${ret.id}')" style="color: red; border:none; background:none; cursor:pointer; font-weight:bold;">إلغاء المرتجع</button>
                    </td>
                </tr>
            `;
        });
    }
};