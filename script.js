// Sample Medical Records Data
const medicalRecords = [
    {
        date: "2025-01-15",
        hospital: "City General Hospital",
        type: "Blood Test Report",
        description: "Complete Blood Count (CBC) - All parameters within normal range. Hemoglobin: 14.2 g/dL",
        encrypted: true
    },
    {
        date: "2024-12-10",
        hospital: "MediCare Clinic",
        type: "Chest X-Ray",
        description: "Chest X-Ray examination completed. No abnormalities detected in lung fields or cardiac silhouette.",
        encrypted: true
    },
    {
        date: "2024-11-05",
        hospital: "St. Mary's Hospital",
        type: "Prescription & Consultation",
        description: "Diagnosed with mild respiratory infection. Prescribed: Amoxicillin 500mg (7 days), rest recommended.",
        encrypted: true
    },
    {
        date: "2024-10-20",
        hospital: "City General Hospital",
        type: "Brain MRI Scan",
        description: "MRI brain without contrast - Normal findings. No mass lesions or abnormal signal intensity detected.",
        encrypted: true
    },
    {
        date: "2024-09-15",
        hospital: "HealthPlus Diagnostics",
        type: "Lipid Profile Test",
        description: "Total Cholesterol: 215 mg/dL (slightly elevated). LDL: 140 mg/dL. Dietary modification recommended.",
        encrypted: true
    }
];

// Sample Access Control Data
const accessControl = [
    {
        hospital: "City General Hospital",
        doctor: "Dr. Sarah Johnson (Cardiologist)",
        grantedDate: "2024-06-15",
        status: "active",
        permissions: "Complete medical history and test results"
    },
    {
        hospital: "MediCare Clinic",
        doctor: "Dr. Michael Chen (General Physician)",
        grantedDate: "2024-08-20",
        status: "active",
        permissions: "Recent records only (last 6 months)"
    },
    {
        hospital: "Downtown Health Center",
        doctor: "Dr. Emily Rodriguez (Dermatologist)",
        grantedDate: "2023-12-10",
        status: "revoked",
        permissions: "Access revoked by patient on Jan 10, 2025"
    }
];

// Sample Consent Data
const consents = [
    {
        title: "Cardiovascular Research Study",
        hospital: "City General Hospital - Research Department",
        grantedDate: "2024-07-01",
        expiresDate: "2026-07-01",
        description: "Permission to use de-identified medical data for cardiovascular disease research and statistical analysis.",
        permissions: ["Anonymized data sharing", "Statistical analysis", "Research publications only"]
    },
    {
        title: "Emergency Medical Access",
        hospital: "Regional Emergency Network",
        grantedDate: "2024-01-15",
        expiresDate: "2025-01-15",
        description: "Pre-authorized emergency access to critical medical information during life-threatening situations.",
        permissions: ["Emergency room access", "Allergies and medication history", "Blood type and critical info"]
    }
];

// Function to format date nicely
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Function to load medical timeline
function loadTimeline() {
    const timeline = document.getElementById('medicalTimeline');
    timeline.innerHTML = '';
    
    medicalRecords.forEach(record => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';
        timelineItem.innerHTML = `
            <div class="timeline-date">📅 ${formatDate(record.date)}</div>
            <div class="timeline-hospital">🏥 ${record.hospital}</div>
            <div class="timeline-type">${record.type}</div>
            <div class="timeline-description">${record.description}</div>
            <span class="encryption-badge">
                🔒 ${record.encrypted ? 'End-to-End Encrypted' : 'Not Encrypted'}
            </span>
        `;
        timeline.appendChild(timelineItem);
    });
}

// Function to load access control
function loadAccessControl() {
    const accessList = document.getElementById('accessList');
    accessList.innerHTML = '';
    
    accessControl.forEach((access, index) => {
        const accessItem = document.createElement('div');
        accessItem.className = 'access-item';
        accessItem.innerHTML = `
            <div class="access-header">
                <div class="access-hospital">🏥 ${access.hospital}</div>
                <span class="access-status status-${access.status}">
                    ${access.status === 'active' ? '✅ Active Access' : '❌ Revoked'}
                </span>
            </div>
            <div class="access-details">
                <strong>Healthcare Provider:</strong> ${access.doctor}<br>
                <strong>Access Granted:</strong> ${formatDate(access.grantedDate)}<br>
                <strong>Permission Level:</strong> ${access.permissions}
            </div>
            <div class="access-actions">
                ${access.status === 'active' 
                    ? `<button class="btn btn-revoke" onclick="revokeAccess(${index})">🚫 Revoke Access</button>`
                    : `<button class="btn btn-grant" onclick="grantAccess(${index})">✅ Restore Access</button>`
                }
            </div>
        `;
        accessList.appendChild(accessItem);
    });
}

// Function to load consents
function loadConsents() {
    const consentList = document.getElementById('consentList');
    consentList.innerHTML = '';
    
    consents.forEach((consent, index) => {
        const consentItem = document.createElement('div');
        consentItem.className = 'consent-item';
        
        const permissionsList = consent.permissions.map(p => 
            `<div class="permission-item">✓ ${p}</div>`
        ).join('');
        
        consentItem.innerHTML = `
            <div class="consent-header">
                <div>
                    <div class="consent-title">${consent.title}</div>
                    <div class="consent-date">🏥 ${consent.hospital} • Granted on ${formatDate(consent.grantedDate)}</div>
                </div>
                <span class="consent-expires">⏰ Valid until ${formatDate(consent.expiresDate)}</span>
            </div>
            <div class="consent-description">${consent.description}</div>
            <div class="consent-permissions">
                <h4>Permissions Granted:</h4>
                ${permissionsList}
            </div>
            <button class="btn btn-revoke-consent" onclick="revokeConsent(${index})">🚫 Withdraw Consent</button>
        `;
        consentList.appendChild(consentItem);
    });
}

// Tab switching function
function showTab(tabName) {
    // Hide all tab contents
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from all tab buttons
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show the selected tab content
    document.getElementById(tabName + '-tab').classList.add('active');
    
    // Add active class to the clicked button
    event.target.classList.add('active');
}

// Access control functions
function revokeAccess(index) {
    const hospitalName = accessControl[index].hospital;
    if (confirm(`Are you sure you want to revoke access for ${hospitalName}?\n\nThey will no longer be able to view your medical records.`)) {
        accessControl[index].status = 'revoked';
        accessControl[index].permissions = 'Access revoked by patient';
        loadAccessControl();
        updateStats();
        showNotification('✅ Access Revoked', `${hospitalName} can no longer access your medical records.`);
    }
}

function grantAccess(index) {
    const hospitalName = accessControl[index].hospital;
    if (confirm(`Grant access to ${hospitalName}?\n\nThey will be able to view your medical records.`)) {
        accessControl[index].status = 'active';
        accessControl[index].permissions = 'Full access to medical history';
        loadAccessControl();
        updateStats();
        showNotification('✅ Access Granted', `${hospitalName} can now access your medical records.`);
    }
}

// Consent management function
function revokeConsent(index) {
    const consentTitle = consents[index].title;
    if (confirm(`Are you sure you want to withdraw consent for:\n\n"${consentTitle}"\n\nThis action cannot be undone.`)) {
        consents.splice(index, 1);
        loadConsents();
        updateStats();
        showNotification('✅ Consent Withdrawn', `Your consent for "${consentTitle}" has been successfully withdrawn.`);
    }
}

// Update statistics in the dashboard
function updateStats() {
    document.getElementById('recordCount').textContent = medicalRecords.length;
    
    const uniqueHospitals = new Set(medicalRecords.map(r => r.hospital));
    document.getElementById('hospitalCount').textContent = uniqueHospitals.size;
    
    document.getElementById('consentCount').textContent = consents.length;
}

// Simple notification system
function showNotification(title, message) {
    alert(`${title}\n\n${message}`);
}

// Emergency Access Modal Functions
function openEmergencyModal() {
    document.getElementById('emergencyModal').style.display = 'block';
    resetEmergencyModal();
}

function closeEmergencyModal() {
    document.getElementById('emergencyModal').style.display = 'none';
    resetEmergencyModal();
}

function resetEmergencyModal() {
    // Reset to step 1
    document.getElementById('step1').classList.remove('hidden');
    document.getElementById('step2').classList.add('hidden');
    document.getElementById('step3').classList.add('hidden');
    document.getElementById('emergencyCode').classList.add('hidden');
    
    // Reset scan animation
    document.getElementById('scanAnimation').classList.remove('active');
}

// Biometric scan simulation
function startBiometricScan() {
    const scanAnimation = document.getElementById('scanAnimation');
    const step1 = document.getElementById('step1');
    const step2 = document.getElementById('step2');
    
    // Start scanning animation
    scanAnimation.classList.add('active');
    
    // Simulate biometric verification (3 seconds)
    setTimeout(() => {
        scanAnimation.classList.remove('active');
        alert('✅ Biometric Verification Successful!\n\nYour identity has been confirmed.');
        
        // Move to step 2
        step1.classList.add('hidden');
        step2.classList.remove('hidden');
        
        // Auto-scroll to step 2
        step2.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Add event listeners to duration options
        addDurationListeners();
    }, 3000);
}

// Add listeners to duration radio buttons
function addDurationListeners() {
    const durationInputs = document.querySelectorAll('input[name="duration"]');
    durationInputs.forEach(input => {
        input.addEventListener('change', () => {
            const step2 = document.getElementById('step2');
            const step3 = document.getElementById('step3');
            
            // Move to step 3
            step2.classList.add('hidden');
            step3.classList.remove('hidden');
            
            // Update confirmation details
            updateConfirmationDetails(input.value);
            
            // Auto-scroll to step 3
            step3.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    });
}

// Update confirmation details based on selected duration
function updateConfirmationDetails(hours) {
    const now = new Date();
    const expiryDate = new Date(now.getTime() + (hours * 60 * 60 * 1000));
    
    document.getElementById('selectedDuration').textContent = `${hours} Hour${hours > 1 ? 's' : ''}`;
    document.getElementById('expiryTime').textContent = expiryDate.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });
}

// Confirm emergency access and generate code
function confirmEmergencyAccess() {
    const duration = document.querySelector('input[name="duration"]:checked').value;
    
    // Hide all steps
    document.getElementById('step1').classList.add('hidden');
    document.getElementById('step2').classList.add('hidden');
    document.getElementById('step3').classList.add('hidden');
    
    // Generate random access code
    const randomNum = Math.floor(Math.random() * 9000) + 1000;
    const accessCode = `EMG-2025-${randomNum}`;
    
    // Show success message with code
    document.getElementById('accessCode').textContent = accessCode;
    document.getElementById('codeExpiry').textContent = `${duration} hour${duration > 1 ? 's' : ''}`;
    document.getElementById('emergencyCode').classList.remove('hidden');
    
    // Auto-scroll to code
    document.getElementById('emergencyCode').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Close modal when clicking outside of it
window.onclick = function(event) {
    const modal = document.getElementById('emergencyModal');
    if (event.target === modal) {
        closeEmergencyModal();
    }
}

// Initialize the dashboard when page loads
window.addEventListener('DOMContentLoaded', function() {
    console.log('🏥 SecureHealth Portal Initializing...');
    loadTimeline();
    loadAccessControl();
    loadConsents();
    updateStats();
    console.log('✅ All systems operational - Portal ready!');
});