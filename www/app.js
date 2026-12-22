const bagsInput = document.getElementById('bags');
const itemsInput = document.getElementById('itemsPerBag');
const btnCalc = document.getElementById('btnCalc');
const btnClear = document.getElementById('btnClear');
const errorBox = document.getElementById('errorBox');
const resultValue = document.getElementById('resultValue');

function showError(message) {
    errorBox.textContent = message;
    errorBox.classList.remove('hidden');
    resultValue.textContent = '- ชิ้น'; // ล้างผลเก่า
}

function hideError() {
    errorBox.textContent = '';
    errorBox.classList.add('hidden');
}

function validateNumber(rawValue, fieldName) {
    const trimmed = rawValue.trim();
    if (trimmed === '') {
        return { valid: false, message: `กรุณากรอก${fieldName}` };
    }
    // ตรวจสอบว่าเป็นจำนวนเต็มเท่านั้น (ไม่รับทศนิยมหรือตัวอักษร)
    if (!/^\d+$/.test(trimmed)) {
        return { valid: false, message: `${fieldName} ต้องเป็นจำนวนเต็มตั้งแต่ 1 ถึง 1,000 เท่านั้น` };
    }
    const num = Number(trimmed);
    if (num < 1 || num > 1000) {
        return { valid: false, message: `${fieldName} ต้องอยู่ระหว่าง 1 ถึง 1,000` };
    }
    return { valid: true, value: num };
}

btnCalc.addEventListener('click', () => {
    const bagsCheck = validateNumber(bagsInput.value, 'จำนวนถุง');
    if (!bagsCheck.valid) {
        showError(bagsCheck.message);
        return;
    }

    const itemsCheck = validateNumber(itemsInput.value, 'จำนวนชิ้นต่อถุง');
    if (!itemsCheck.valid) {
        showError(itemsCheck.message);
        return;
    }

    hideError();
    const total = bagsCheck.value * itemsCheck.value;
    resultValue.textContent = `${total.toLocaleString()} ชิ้น`;
});

btnClear.addEventListener('click', () => {
    bagsInput.value = '';
    itemsInput.value = '';
    hideError();
    resultValue.textContent = '- ชิ้น';
    bagsInput.focus();
});
