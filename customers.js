const customers = {
    generateCustomerData() {
        const custMap = {};
        
        // حساب الأوردرات
        app.data.orders.forEach(ord => {
            if(!custMap[ord.customer]) {
                custMap[ord.customer] = { name: ord.customer, phone: ord.phone, totalPurchases: 0, totalPaid: 0, totalReturns: 0 };
            }
            custMap[ord.customer].totalPurchases += Number(ord.total);
            custMap[ord.customer].totalPaid += Number(ord.paid);
            custMap[ord.customer].phone = ord.phone; // تحديث الرقم لآخر أوردر
        });

        // حساب المرتجعات
        app.data.returns.forEach(ret => {
            if(!custMap[ret.customer]) {
                 custMap[ret.customer] = { name: ret.customer, phone: 'غير مسجل', totalPurchases: 0, totalPaid: 0, totalReturns: 0 };
            }
            custMap[ret.customer].totalReturns += Number(ret.total);
        });

        return Object.values(custMap);
    },

    renderTable() {
        const tbody = document.querySelector('#customers-table tbody');
        tbody.innerHTML = '';
        const data = this.generateCustomerData();

        data.forEach(cust => {
            const netPurchases = cust.totalPurchases - cust.totalReturns;
            const due = netPurchases - cust.totalPaid;
            
            tbody.innerHTML += `
                <tr>
                    <td><strong>${cust.name}</strong></td>
                    <td>${cust.phone}</td>
                    <td>${cust.totalPurchases.toLocaleString()}</td>
                    <td style="color:#f39c12">${cust.totalReturns.toLocaleString()}</td>
                    <td><strong>${netPurchases.toLocaleString()}</strong></td>
                    <td style="color:#27ae60">${cust.totalPaid.toLocaleString()}</td>
                    <td style="color: ${due > 0 ? '#e74c3c' : (due < 0 ? '#3498db' : '#27ae60')}; font-weight: bold; font-size: 16px;">
                        ${due > 0 ? due.toLocaleString() + ' (عليه)' : (due < 0 ? Math.abs(due).toLocaleString() + ' (له)' : 'خالص')}
                    </td>
                </tr>
            `;
        });
    }
};