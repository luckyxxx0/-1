let selectedFile = null;

document.addEventListener('DOMContentLoaded', function() {
    const fileInput = document.getElementById('fileInput');
    const uploadArea = document.getElementById('uploadArea');
    const fileInfo = document.getElementById('fileInfo');
    const submitBtn = document.getElementById('submitBtn');
    const removeBtn = document.getElementById('removeBtn');
    const loading = document.getElementById('loading');

    if (fileInput) {
        fileInput.addEventListener('change', handleFileSelect);
        uploadArea.addEventListener('click', () => fileInput.click());

        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('drag-over');
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('drag-over');
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('drag-over');
            const files = e.dataTransfer.files;
            if (files.length > 0 && files[0].type === 'application/pdf') {
                fileInput.files = files;
                handleFileSelect();
            } else {
                showToast('Please upload a PDF file', 'error');
            }
        });

        removeBtn.addEventListener('click', () => {
            selectedFile = null;
            fileInput.value = '';
            fileInfo.style.display = 'none';
            uploadArea.style.display = 'block';
            submitBtn.disabled = true;
        });

        submitBtn.addEventListener('click', handleSubmit);
    }

    if (document.getElementById('copyBtn')) {
        document.getElementById('copyBtn').addEventListener('click', copyToClipboard);
        document.getElementById('downloadBtn').addEventListener('click', downloadSummary);
        loadSummaryData();
    }
});

function handleFileSelect() {
    const fileInput = document.getElementById('fileInput');
    const file = fileInput.files[0];

    if (file && file.type === 'application/pdf') {
        selectedFile = file;
        displayFileInfo(file);
        document.getElementById('submitBtn').disabled = false;
    } else {
        showToast('Please select a valid PDF file', 'error');
    }
}

function displayFileInfo(file) {
    const fileInfo = document.getElementById('fileInfo');
    const uploadArea = document.getElementById('uploadArea');
    const fileName = document.getElementById('fileName');
    const fileSize = document.getElementById('fileSize');

    fileName.textContent = file.name;
    fileSize.textContent = formatFileSize(file.size);

    uploadArea.style.display = 'none';
    fileInfo.style.display = 'flex';
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

function handleSubmit() {
    if (!selectedFile) return;

    const submitBtn = document.getElementById('submitBtn');
    const fileInfo = document.getElementById('fileInfo');
    const loading = document.getElementById('loading');

    submitBtn.style.display = 'none';
    fileInfo.style.display = 'none';
    loading.style.display = 'block';

    localStorage.setItem('uploadedFileName', selectedFile.name);
    localStorage.setItem('uploadedFileSize', selectedFile.size);

    setTimeout(() => {
        window.location.href = 'summary.html';
    }, 2000);
}

function loadSummaryData() {
    const fileName = localStorage.getItem('uploadedFileName') || 'document.pdf';
    const summaryFileName = document.getElementById('summaryFileName');
    if (summaryFileName) {
        summaryFileName.textContent = fileName;
    }
}

function copyToClipboard() {
    const summaryContent = document.getElementById('summaryContent');
    const text = summaryContent.innerText;

    navigator.clipboard.writeText(text).then(() => {
        showToast('Copied to clipboard!', 'success');
    }).catch(err => {
        showToast('Failed to copy', 'error');
    });
}

function downloadSummary() {
    const summaryContent = document.getElementById('summaryContent');
    const text = summaryContent.innerText;
    const fileName = localStorage.getItem('uploadedFileName') || 'document';
    const summaryFileName = fileName.replace('.pdf', '_summary.txt');

    const blob = new Blob([text], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = summaryFileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    showToast('Summary downloaded!', 'success');
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    if (!toast) return;

    const toastMessage = document.getElementById('toastMessage');
    toastMessage.textContent = message;

    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}