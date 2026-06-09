const app = {
    data: {
        orders: [],
        customers: [],
        returns: []
    },

    init() {
        this.loadData();
        this.updateDashboard();
        this.applyTheme();
    },

    loadData() {
        const stored = localStorage.getItem('tailung_erp_data');
        if (stored) {
            const parsed = JSON.parse(stored);
            this.data = { ...this.data, ...parsed }; // لضمان وجود المصفوفات الجديدة لو الكود قديم
        }
    },

    saveData() {
        localStorage.setItem('tailung_erp_data', JSON.stringify(this.data));
        this.updateDashboard();
        if(document.getElementById('customers').classList.contains('active')) customers.renderTable();
    },

    switchPage(pageId) {
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
        
        document.getElementById(pageId).classList.add('active');
        event.currentTarget.classList.add('active');

        if(pageId === 'orders') orders.renderTable();
        if(pageId === 'customers') customers.renderTable();
        if(pageId === 'returns') returnsApp.renderTable();
    },

    showToast(message, isError = false) {
        const toast = document.getElementById('toast');
        toast.innerText = message;
        toast.style.background = isError ? '#e74c3c' : 'var(--primary-color)';
        toast.style.right = '20px';
        setTimeout(() => toast.style.right = '-350px', 3000);
    },

    toggleTheme() {
        const body = document.body;
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('tailung_theme', newTheme);
    },

    applyTheme() {
        const savedTheme = localStorage.getItem('tailung_theme');
        if (savedTheme) document.body.setAttribute('data-theme', savedTheme);
    },

    updateDashboard() {
        const totalSales = this.data.orders.reduce((sum, ord) => sum + Number(ord.total), 0);
        const totalPaid = this.data.orders.reduce((sum, ord) => sum + Number(ord.paid), 0);
        const totalReturns = this.data.returns.reduce((sum, ret) => sum + Number(ret.total), 0);
        
        const netSales = totalSales - totalReturns;
        const totalDue = totalSales - totalPaid - totalReturns;

        document.getElementById('total-sales').innerText = totalSales.toLocaleString() + ' ج.م';
        document.getElementById('total-paid').innerText = totalPaid.toLocaleString() + ' ج.م';
        document.getElementById('total-returns').innerText = totalReturns.toLocaleString() + ' ج.م';
        document.getElementById('net-sales').innerText = netSales.toLocaleString() + ' ج.م';
        document.getElementById('total-due').innerText = totalDue.toLocaleString() + ' ج.م';
        document.getElementById('total-orders').innerText = this.data.orders.length;
    },

    // طباعة الصفحة الحالية
    printCurrentPage() {
        window.print();
    },

    // تصدير الإكسيل (Excel)
    exportExcel() {
        if(typeof XLSX === 'undefined') return alert('جارٍ تحميل مكتبة الإكسيل، يرجى المحاولة بعد ثانية.');
        
        const wb = XLSX.utils.book_new();
        
        const wsOrders = XLSX.utils.json_to_sheet(this.data.orders);
        XLSX.utils.book_append_sheet(wb, wsOrders, "الأوردرات");

        const wsReturns = XLSX.utils.json_to_sheet(this.data.returns);
        XLSX.utils.book_append_sheet(wb, wsReturns, "المرتجعات");

        XLSX.writeFile(wb, `TaiLung_Data_${new Date().toISOString().slice(0,10)}.xlsx`);
        this.showToast('تم تصدير ملف الإكسيل بنجاح');
    },

    // استيراد الإكسيل (Excel)
    importExcel(event) {
        const file = event.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = new Uint8Array(e.target.result);
                const workbook = XLSX.read(data, {type: 'array'});
                
                if(workbook.Sheets["الأوردرات"]) {
                    this.data.orders = XLSX.utils.sheet_to_json(workbook.Sheets["الأوردرات"]);
                }
                if(workbook.Sheets["المرتجعات"]) {
                    this.data.returns = XLSX.utils.sheet_to_json(workbook.Sheets["المرتجعات"]);
                }

                this.saveData();
                this.init();
                this.showToast('تم استيراد البيانات من الإكسيل بنجاح!');
            } catch (err) {
                this.showToast('خطأ في قراءة ملف الإكسيل', true);
            }
        };
        reader.readAsArrayBuffer(file);
    },

    // تصدير JSON (كـ Backup دقيق)
    exportJSON() {
        const dataStr = JSON.stringify(this.data, null, 2);
        const blob = new Blob([dataStr], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `TaiLung_Backup.json`;
        a.click();
        URL.revokeObjectURL(url);
    }
};

app.init();