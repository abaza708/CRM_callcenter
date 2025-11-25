// GOOD TEAM CRM - Main JavaScript Application
// Professional Call Center Management System

class GoodTeamCRM {
    constructor() {
        this.currentUser = null;
        this.users = this.initializeDemoUsers();
        this.leads = [];
        this.attendance = [];
        this.scripts = [];
        this.messages = [];
        this.salaries = [];
        this.callAttempts = [];
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadStoredData();
        this.initializeAnimations();
        this.setupRealTimeFeatures();
    }

    // Demo Data Initialization
    initializeDemoUsers() {
        return [
            {
                id: 'admin-001',
                email: 'admin@goodteam.com',
                password: 'admin123',
                name: 'Administrator',
                role: 'admin',
                hireDate: '2024-01-01',
                salaryRate: 5000,
                status: 'active',
                avatar: '👨‍💼'
            },
            {
                id: 'ttc-001',
                email: 'ttc@goodteam.com',
                password: 'ttc123',
                name: 'Sarah Johnson',
                role: 'ttc_operator',
                hireDate: '2024-02-15',
                salaryRate: 3000,
                status: 'active',
                avatar: '👩‍💼'
            },
            {
                id: 'ttc-002',
                email: 'ttc2@goodteam.com',
                password: 'ttc123',
                name: 'Mike Chen',
                role: 'ttc_operator',
                hireDate: '2024-03-01',
                salaryRate: 3200,
                status: 'active',
                avatar: '👨‍💻'
            },
            {
                id: 'call-001',
                email: 'call@goodteam.com',
                password: 'call123',
                name: 'Emily Rodriguez',
                role: 'call_center_operator',
                hireDate: '2024-01-20',
                salaryRate: 2500,
                status: 'active',
                avatar: '👩‍💻'
            },
            {
                id: 'call-002',
                email: 'call2@goodteam.com',
                password: 'call123',
                name: 'David Kim',
                role: 'call_center_operator',
                hireDate: '2024-02-10',
                salaryRate: 2700,
                status: 'active',
                avatar: '👨‍💼'
            }
        ];
    }

    // Authentication System
    login(email, password) {
        const user = this.users.find(u => u.email === email && u.password === password);
        
        if (user) {
            this.currentUser = user;
            localStorage.setItem('goodteam_user', JSON.stringify(user));
            this.showNotification('Success', 'Login successful!', 'success');
            this.redirectToDashboard(user.role);
            return true;
        } else {
            this.showNotification('Error', 'Invalid email or password', 'error');
            return false;
        }
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('goodteam_user');
        window.location.href = 'index.html';
    }

    checkAuth() {
        const storedUser = localStorage.getItem('goodteam_user');
        if (storedUser) {
            this.currentUser = JSON.parse(storedUser);
            return true;
        }
        return false;
    }

    redirectToDashboard(role) {
        setTimeout(() => {
            switch (role) {
                case 'admin':
                    window.location.href = 'admin.html';
                    break;
                case 'ttc_operator':
                    window.location.href = 'ttc-operator.html';
                    break;
                case 'call_center_operator':
                    window.location.href = 'call-center.html';
                    break;
                default:
                    window.location.href = 'index.html';
            }
        }, 1500);
    }

    // Notification System
    showNotification(title, message, type = 'info') {
        const notification = document.getElementById('notification');
        const titleEl = document.getElementById('notificationTitle');
        const messageEl = document.getElementById('notificationMessage');
        const iconEl = document.getElementById('notificationIcon');

        // Set icon based on type
        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };

        iconEl.textContent = icons[type] || icons.info;
        titleEl.textContent = title;
        messageEl.textContent = message;

        // Show notification
        notification.classList.remove('translate-x-full');
        notification.classList.add('translate-x-0');

        // Auto hide after 4 seconds
        setTimeout(() => {
            notification.classList.remove('translate-x-0');
            notification.classList.add('translate-x-full');
        }, 4000);
    }

    // Lead Management
    addLead(leadData) {
        const newLead = {
            id: 'lead-' + Date.now(),
            ...leadData,
            createdBy: this.currentUser.id,
            createdAt: new Date().toISOString(),
            status: 'new',
            assignedTo: this.getRandomCallCenterOperator()
        };

        this.leads.push(newLead);
        this.saveData('goodteam_leads', this.leads);
        this.showNotification('Success', 'Lead added successfully!', 'success');
        
        // Send notification to assigned operator
        this.sendNotificationToUser(newLead.assignedTo, 'New Lead Assigned', `New lead "${newLead.leadName}" has been assigned to you`);
        
        return newLead;
    }

    getLeadsByUser(userId = null) {
        if (this.currentUser.role === 'admin') {
            return this.leads;
        } else if (this.currentUser.role === 'ttc_operator') {
            return this.leads.filter(lead => lead.createdBy === this.currentUser.id);
        } else {
            return this.leads.filter(lead => lead.assignedTo === this.currentUser.id);
        }
    }

    updateLead(leadId, updates) {
        const leadIndex = this.leads.findIndex(lead => lead.id === leadId);
        if (leadIndex !== -1) {
            this.leads[leadIndex] = { ...this.leads[leadIndex], ...updates, updatedAt: new Date().toISOString() };
            this.saveData('goodteam_leads', this.leads);
            this.showNotification('Success', 'Lead updated successfully!', 'success');
            return this.leads[leadIndex];
        }
        return null;
    }

    // Call Attempts Management
    addCallAttempt(leadId, attemptData) {
        const lead = this.leads.find(l => l.id === leadId);
        if (!lead) return null;

        const newAttempt = {
            id: 'attempt-' + Date.now(),
            leadId: leadId,
            operatorId: this.currentUser.id,
            attemptNumber: this.getNextAttemptNumber(leadId),
            ...attemptData,
            timestamp: new Date().toISOString()
        };

        this.callAttempts.push(newAttempt);
        this.saveData('goodteam_callAttempts', this.callAttempts);

        // Update lead status based on call result
        this.updateLeadStatusBasedOnCall(leadId, attemptData.callResult);
        
        this.showNotification('Success', 'Call attempt recorded!', 'success');
        return newAttempt;
    }

    getNextAttemptNumber(leadId) {
        const attempts = this.callAttempts.filter(a => a.leadId === leadId);
        return attempts.length + 1;
    }

    updateLeadStatusBasedOnCall(leadId, callResult) {
        let newStatus = 'in_progress';
        
        switch (callResult) {
            case 'interested':
                newStatus = 'completed';
                break;
            case 'not_interested':
            case 'wrong_number':
                newStatus = 'closed';
                break;
            case 'call_back':
                newStatus = 'callback_scheduled';
                break;
            default:
                newStatus = 'in_progress';
        }

        this.updateLead(leadId, { status: newStatus });
    }

    // Attendance System
    clockIn() {
        const today = new Date().toDateString();
        const existingAttendance = this.attendance.find(a => 
            a.operatorId === this.currentUser.id && 
            new Date(a.date).toDateString() === today
        );

        if (existingAttendance && existingAttendance.checkInTime) {
            this.showNotification('Info', 'You are already clocked in for today', 'info');
            return null;
        }

        const newAttendance = {
            id: 'attendance-' + Date.now(),
            operatorId: this.currentUser.id,
            checkInTime: new Date().toISOString(),
            checkOutTime: null,
            date: new Date().toISOString(),
            status: 'present'
        };

        this.attendance.push(newAttendance);
        this.saveData('goodteam_attendance', this.attendance);
        this.showNotification('Success', 'Clocked in successfully!', 'success');
        return newAttendance;
    }

    clockOut() {
        const today = new Date().toDateString();
        const attendanceRecord = this.attendance.find(a => 
            a.operatorId === this.currentUser.id && 
            new Date(a.date).toDateString() === today
        );

        if (!attendanceRecord) {
            this.showNotification('Error', 'You need to clock in first', 'error');
            return null;
        }

        if (attendanceRecord.checkOutTime) {
            this.showNotification('Info', 'You are already clocked out for today', 'info');
            return null;
        }

        attendanceRecord.checkOutTime = new Date().toISOString();
        
        // Calculate total hours
        const checkIn = new Date(attendanceRecord.checkInTime);
        const checkOut = new Date(attendanceRecord.checkOutTime);
        const totalHours = (checkOut - checkIn) / (1000 * 60 * 60);
        attendanceRecord.totalHours = Math.round(totalHours * 100) / 100;

        this.saveData('goodteam_attendance', this.attendance);
        this.showNotification('Success', 'Clocked out successfully!', 'success');
        return attendanceRecord;
    }

    getAttendanceByUser(userId, dateRange = null) {
        let userAttendance = this.attendance.filter(a => a.operatorId === userId);
        
        if (dateRange) {
            const { startDate, endDate } = dateRange;
            userAttendance = userAttendance.filter(a => {
                const attendanceDate = new Date(a.date);
                return attendanceDate >= startDate && attendanceDate <= endDate;
            });
        }
        
        return userAttendance.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    // Scripts Management
    addScript(scriptData) {
        if (this.currentUser.role !== 'admin') {
            this.showNotification('Error', 'Only admins can create scripts', 'error');
            return null;
        }

        const newScript = {
            id: 'script-' + Date.now(),
            ...scriptData,
            createdBy: this.currentUser.id,
            isActive: true,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        this.scripts.push(newScript);
        this.saveData('goodteam_scripts', this.scripts);
        this.showNotification('Success', 'Script created successfully!', 'success');
        return newScript;
    }

    getScripts(filters = {}) {
        let filteredScripts = this.scripts.filter(script => script.isActive);
        
        if (filters.category) {
            filteredScripts = filteredScripts.filter(script => script.category === filters.category);
        }
        
        if (filters.search) {
            const searchTerm = filters.search.toLowerCase();
            filteredScripts = filteredScripts.filter(script => 
                script.scriptName.toLowerCase().includes(searchTerm) ||
                script.scriptContent.toLowerCase().includes(searchTerm)
            );
        }
        
        return filteredScripts;
    }

    // Chat System
    sendMessage(receiverId, messageContent, messageType = 'direct') {
        const newMessage = {
            id: 'message-' + Date.now(),
            senderId: this.currentUser.id,
            receiverId: receiverId,
            messageContent: messageContent,
            messageType: messageType,
            timestamp: new Date().toISOString(),
            isRead: false
        };

        this.messages.push(newMessage);
        this.saveData('goodteam_messages', this.messages);
        
        // Show real-time notification to receiver
        this.sendNotificationToUser(receiverId, 'New Message', `Message from ${this.currentUser.name}`);
        
        return newMessage;
    }

    getMessages(userId = null) {
        if (!userId) {
            return this.messages;
        }
        
        return this.messages.filter(msg => 
            msg.senderId === userId || msg.receiverId === userId
        ).sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
    }

    // Notification System
    sendNotificationToUser(userId, title, message) {
        // In a real system, this would use WebSockets or push notifications
        // For demo purposes, we'll store it and show when user logs in
        const notification = {
            id: 'notification-' + Date.now(),
            userId: userId,
            title: title,
            message: message,
            timestamp: new Date().toISOString(),
            isRead: false
        };

        const notifications = this.getStoredData('goodteam_notifications') || [];
        notifications.push(notification);
        this.saveData('goodteam_notifications', notifications);
    }

    getUserNotifications(userId) {
        const notifications = this.getStoredData('goodteam_notifications') || [];
        return notifications.filter(n => n.userId === userId && !n.isRead);
    }

    // Salary Management
    calculateSalary(operatorId, month, year) {
        const operator = this.users.find(u => u.id === operatorId);
        if (!operator || operator.role === 'admin') return null;

        const attendanceRecords = this.attendance.filter(a => 
            a.operatorId === operatorId &&
            new Date(a.date).getMonth() === month &&
            new Date(a.date).getFullYear() === year
        );

        const workingDays = attendanceRecords.filter(a => a.status === 'present').length;
        const baseSalary = operator.salaryRate;
        const totalSalary = (baseSalary * workingDays) / 22; // Assuming 22 working days per month

        const salaryRecord = {
            id: 'salary-' + Date.now(),
            operatorId: operatorId,
            month: month,
            year: year,
            baseSalary: baseSalary,
            workingDays: workingDays,
            totalSalary: Math.round(totalSalary * 100) / 100,
            bonuses: 0,
            deductions: 0,
            status: 'pending',
            createdAt: new Date().toISOString()
        };

        this.salaries.push(salaryRecord);
        this.saveData('goodteam_salaries', this.salaries);
        return salaryRecord;
    }

    // Utility Functions
    getRandomCallCenterOperator() {
        const callCenterOperators = this.users.filter(u => u.role === 'call_center_operator' && u.status === 'active');
        if (callCenterOperators.length === 0) return null;
        return callCenterOperators[Math.floor(Math.random() * callCenterOperators.length)].id;
    }

    formatDate(dateString) {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    formatCurrency(amount) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(amount);
    }

    // Data Persistence
    saveData(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    }

    getStoredData(key) {
        const stored = localStorage.getItem(key);
        return stored ? JSON.parse(stored) : null;
    }

    loadStoredData() {
        this.leads = this.getStoredData('goodteam_leads') || [];
        this.attendance = this.getStoredData('goodteam_attendance') || [];
        this.scripts = this.getStoredData('goodteam_scripts') || this.initializeDemoScripts();
        this.messages = this.getStoredData('goodteam_messages') || [];
        this.salaries = this.getStoredData('goodteam_salaries') || [];
        this.callAttempts = this.getStoredData('goodteam_callAttempts') || [];
    }

    initializeDemoScripts() {
        return [
            {
                id: 'script-001',
                scriptName: 'Welcome Script',
                category: 'Introduction',
                scriptContent: 'Hello! Thank you for your interest in our services. My name is [Your Name] and I\'ll be happy to assist you today.',
                createdBy: 'admin-001',
                isActive: true,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            },
            {
                id: 'script-002',
                scriptName: 'Product Inquiry',
                category: 'Sales',
                scriptContent: 'I understand you\'re interested in our products. Let me provide you with detailed information about our offerings.',
                createdBy: 'admin-001',
                isActive: true,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            },
            {
                id: 'script-003',
                scriptName: 'Closing Script',
                category: 'Closing',
                scriptContent: 'Thank you for your time today. Is there anything else I can help you with? We appreciate your business!',
                createdBy: 'admin-001',
                isActive: true,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            }
        ];
    }

    // Event Listeners Setup
    setupEventListeners() {
        // Login form submission
        const authForm = document.getElementById('authForm');
        if (authForm) {
            authForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }

        // Logout functionality
        document.addEventListener('click', (e) => {
            if (e.target.matches('[data-action="logout"]')) {
                this.logout();
            }
        });
    }

    handleLogin() {
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const btnText = document.getElementById('btnText');
        const btnLoading = document.getElementById('btnLoading');
        const loginBtn = document.getElementById('loginBtn');

        // Show loading state
        btnText.classList.add('hidden');
        btnLoading.classList.remove('hidden');
        loginBtn.disabled = true;

        // Simulate API call delay
        setTimeout(() => {
            const success = this.login(email, password);
            
            // Reset button state
            btnText.classList.remove('hidden');
            btnLoading.classList.add('hidden');
            loginBtn.disabled = false;
        }, 1000);
    }

    // Animation Initialization
    initializeAnimations() {
        // Add entrance animations to elements
        const animateElements = document.querySelectorAll('[data-animate]');
        animateElements.forEach((element, index) => {
            anime({
                targets: element,
                opacity: [0, 1],
                translateY: [30, 0],
                duration: 800,
                delay: index * 100,
                easing: 'easeOutQuart'
            });
        });
    }

    // Real-time Features Setup
    setupRealTimeFeatures() {
        // Simulate real-time updates
        setInterval(() => {
            this.simulateRealTimeUpdates();
        }, 30000); // Every 30 seconds
    }

    simulateRealTimeUpdates() {
        // Simulate new lead assignment
        if (this.currentUser && this.currentUser.role === 'call_center_operator') {
            if (Math.random() < 0.1) { // 10% chance
                this.showNotification('New Lead', 'A new lead has been assigned to you', 'info');
            }
        }

        // Simulate chat messages
        if (this.currentUser && Math.random() < 0.05) { // 5% chance
            this.showNotification('Chat', 'You have a new message', 'info');
        }
    }
}

// Initialize the application
let crmApp;

document.addEventListener('DOMContentLoaded', function() {
    crmApp = new GoodTeamCRM();
    
    // Check if user is already logged in
    if (crmApp.checkAuth() && window.location.pathname.includes('index.html')) {
        crmApp.showNotification('Welcome Back', `Welcome ${crmApp.currentUser.name}!`, 'success');
        crmApp.redirectToDashboard(crmApp.currentUser.role);
    }
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = GoodTeamCRM;
}