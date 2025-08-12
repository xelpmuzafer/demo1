// Amazon Seller Central MTR Monthly Report Flow

// Handle login functionality
function login() {
    const userId = document.getElementById('userId').value;
    const password = document.getElementById('password').value;
    
    if (userId && password) {
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('dashboard').style.display = 'block';
        // Show only the first step initially
        hideAllSteps();
        document.getElementById('dashboardStep').style.display = 'block';
    } else {
        alert('Please enter User ID and Password');
    }
}

// Navigate between steps
function goToStep(stepId) {
    hideAllSteps();
    document.getElementById(stepId).style.display = 'block';
    
    // Scroll to top of the step
    window.scrollTo(0, 0);
}

// Hide all step sections
function hideAllSteps() {
    const steps = document.querySelectorAll('.step-section');
    steps.forEach(step => {
        step.style.display = 'none';
    });
    
    // Also hide success message when changing steps
    document.getElementById('downloadSuccess').style.display = 'none';
}

// Download selected report
function downloadReport(type) {
    const year = document.getElementById('year').value;
    const month = document.getElementById('month').value;
    
    // Simulate file download
    const link = document.createElement('a');
    link.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent('Sample,CSV,Data');
    link.download = `MTR_Monthly_Report_${type}_${year}_${month}.csv`;
    link.click();
    
    // Show success message
    hideAllSteps();
    document.getElementById('downloadSuccess').style.display = 'block';
}

// Handle logout functionality
function logout() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('dashboard').style.display = 'none';
    document.getElementById('downloadSuccess').style.display = 'none';
    document.getElementById('userId').value = '';
    document.getElementById('password').value = '';
}
