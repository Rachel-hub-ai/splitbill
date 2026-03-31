let members = [];
let colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9'];

document.getElementById('addMember').addEventListener('click', addMember);
document.getElementById('splitDirect').addEventListener('click', splitDirect);
document.getElementById('splitManual').addEventListener('click', splitManual);

function addMember() {
    const name = document.getElementById('memberName').value.trim();
    if (name && !members.find(m => m.name === name)) {
        const color = colors[members.length % colors.length];
        members.push({ name, color, balance: 0 });
        updateMemberList();
        updateMemberCheckboxes();
        updatePayers();
        document.getElementById('memberName').value = '';
    }
}

function updateMemberList() {
    const list = document.getElementById('memberList');
    list.innerHTML = '';
    members.forEach(member => {
        const li = document.createElement('li');
        li.textContent = member.name;
        li.style.backgroundColor = member.color;
        li.style.color = 'white';
        list.appendChild(li);
    });
}

function updateMemberCheckboxes() {
    const container = document.getElementById('memberCheckboxes');
    container.innerHTML = '';
    members.forEach(member => {
        const label = document.createElement('label');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.value = member.name;
        label.appendChild(checkbox);
        label.appendChild(document.createTextNode(member.name));
        label.style.marginRight = '10px';
        container.appendChild(label);
    });
}

function updatePayers() {
    const directSelect = document.getElementById('directPayer');
    const manualSelect = document.getElementById('manualPayer');
    directSelect.innerHTML = '<option value="">选择付款人</option>';
    manualSelect.innerHTML = '<option value="">选择付款人</option>';
    members.forEach(member => {
        const option1 = document.createElement('option');
        option1.value = member.name;
        option1.textContent = member.name;
        directSelect.appendChild(option1);
        const option2 = document.createElement('option');
        option2.value = member.name;
        option2.textContent = member.name;
        manualSelect.appendChild(option2);
    });
}

function splitDirect() {
    const payerName = document.getElementById('directPayer').value;
    const amount = parseFloat(document.getElementById('totalAmount').value);
    if (!payerName || isNaN(amount) || amount <= 0 || members.length < 1) return;
    const payer = members.find(m => m.name === payerName);
    if (!payer) return;
    payer.balance += amount; // 付款人付了钱
    const share = amount / members.length;
    members.forEach(member => member.balance -= share); // 所有成员分摊
    updateSummary();
    document.getElementById('totalAmount').value = '';
    document.getElementById('directPayer').value = '';
}

function splitManual() {
    const payerName = document.getElementById('manualPayer').value;
    const amount = parseFloat(document.getElementById('manualAmount').value);
    const checkboxes = document.querySelectorAll('#memberCheckboxes input:checked');
    if (!payerName || isNaN(amount) || amount <= 0 || checkboxes.length === 0) return;
    const payer = members.find(m => m.name === payerName);
    if (!payer) return;
    payer.balance += amount; // 付款人付了钱
    const share = amount / checkboxes.length;
    checkboxes.forEach(cb => {
        const member = members.find(m => m.name === cb.value);
        if (member) member.balance -= share; // 选中成员分摊
    });
    updateSummary();
    document.getElementById('manualAmount').value = '';
    document.getElementById('manualPayer').value = '';
    checkboxes.forEach(cb => cb.checked = false);
}

function updateSummary() {
    const list = document.getElementById('summaryList');
    list.innerHTML = '';
    members.forEach(member => {
        const li = document.createElement('li');
        li.textContent = `${member.name}: ${member.balance >= 0 ? '需收入' : '需付出'} ${Math.abs(member.balance).toFixed(2)}`;
        li.style.backgroundColor = member.color;
        li.style.color = 'white';
        list.appendChild(li);
    });
}