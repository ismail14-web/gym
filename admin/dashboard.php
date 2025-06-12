<?php
require_once '../config/database.php';
requireRole('admin');

$pdo = getConnection();

// Handle member addition
if ($_POST && isset($_POST['action']) && $_POST['action'] === 'add_member') {
    $full_name = $_POST['full_name'];
    $email = $_POST['email'];
    $phone = $_POST['phone'];
    $address = $_POST['address'];
    $age = $_POST['age'];
    $membership_months = $_POST['membership_months'];
    $start_date = $_POST['start_date'];
    
    // Calculate end date
    $end_date = date('Y-m-d', strtotime($start_date . ' + ' . $membership_months . ' months'));
    
    // Generate member ID
    $stmt = $pdo->query("SELECT COUNT(*) FROM members");
    $count = $stmt->fetchColumn();
    $member_id = 'M' . str_pad($count + 1, 3, '0', STR_PAD_LEFT);
    
    // Create user account
    $password = 'member123'; // Default password
    $hashed_password = password_hash($password, PASSWORD_DEFAULT);
    
    try {
        $pdo->beginTransaction();
        
        // Insert user
        $stmt = $pdo->prepare("INSERT INTO users (email, password, role) VALUES (?, ?, 'member')");
        $stmt->execute([$email, $hashed_password]);
        $user_id = $pdo->lastInsertId();
        
        // Insert member
        $stmt = $pdo->prepare("INSERT INTO members (user_id, full_name, phone, address, age, membership_months, start_date, end_date, member_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
        $stmt->execute([$user_id, $full_name, $phone, $address, $age, $membership_months, $start_date, $end_date, $member_id]);
        
        $pdo->commit();
        $success = "Member added successfully! Member ID: $member_id, Password: $password";
    } catch (Exception $e) {
        $pdo->rollback();
        $error = "Error adding member: " . $e->getMessage();
    }
}

// Handle member deletion
if ($_GET && isset($_GET['delete_member'])) {
    $member_id = $_GET['delete_member'];
    try {
        $stmt = $pdo->prepare("DELETE FROM users WHERE id = (SELECT user_id FROM members WHERE id = ?)");
        $stmt->execute([$member_id]);
        $success = "Member deleted successfully!";
    } catch (Exception $e) {
        $error = "Error deleting member: " . $e->getMessage();
    }
}

// Get statistics
$stmt = $pdo->query("SELECT COUNT(*) FROM members");
$total_members = $stmt->fetchColumn();

$stmt = $pdo->query("SELECT COUNT(*) FROM members WHERE is_active = 1");
$active_members = $stmt->fetchColumn();

$stmt = $pdo->query("SELECT COUNT(*) FROM coaches");
$total_coaches = $stmt->fetchColumn();

$stmt = $pdo->query("SELECT SUM(membership_months * 50) FROM members WHERE is_active = 1");
$monthly_revenue = $stmt->fetchColumn() ?: 0;

// Get members
$stmt = $pdo->query("SELECT * FROM members ORDER BY created_at DESC");
$members = $stmt->fetchAll();

// Get coaches
$stmt = $pdo->query("SELECT * FROM coaches ORDER BY created_at DESC");
$coaches = $stmt->fetchAll();

$page_title = 'Admin Dashboard';
include '../includes/header.php';
?>

<main>
    <!-- Dashboard Header -->
    <div class="dashboard-header">
        <div class="container">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <h1 class="dashboard-title">Admin Dashboard</h1>
                    <p class="dashboard-subtitle">Manage your gym operations</p>
                </div>
                <div style="display: flex; gap: 1rem;">
                    <a href="/logout.php" class="btn btn-outline btn-sm">
                        <i class="fas fa-sign-out-alt"></i> Logout
                    </a>
                </div>
            </div>
        </div>
    </div>

    <div class="container">
        <?php if (isset($success)): ?>
            <div class="alert alert-success"><?php echo htmlspecialchars($success); ?></div>
        <?php endif; ?>
        
        <?php if (isset($error)): ?>
            <div class="alert alert-error"><?php echo htmlspecialchars($error); ?></div>
        <?php endif; ?>

        <!-- Stats Cards -->
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-value" style="color: #3b82f6;"><?php echo $total_members; ?></div>
                <div class="stat-label">Total Members</div>
                <div style="font-size: 0.75rem; color: #666; margin-top: 0.25rem;">
                    <?php echo $active_members; ?> active members
                </div>
            </div>
            
            <div class="stat-card">
                <div class="stat-value" style="color: #10b981;"><?php echo $active_members; ?></div>
                <div class="stat-label">Active Members</div>
                <div style="font-size: 0.75rem; color: #666; margin-top: 0.25rem;">Currently paying members</div>
            </div>
            
            <div class="stat-card">
                <div class="stat-value" style="color: #f59e0b;"><?php echo $total_coaches; ?></div>
                <div class="stat-label">Total Coaches</div>
                <div style="font-size: 0.75rem; color: #666; margin-top: 0.25rem;">Professional trainers</div>
            </div>
            
            <div class="stat-card">
                <div class="stat-value" style="color: #10b981;">$<?php echo number_format($monthly_revenue); ?></div>
                <div class="stat-label">Monthly Revenue</div>
                <div style="font-size: 0.75rem; color: #666; margin-top: 0.25rem;">From active memberships</div>
            </div>
        </div>

        <!-- Members Section -->
        <div class="card mb-4">
            <div class="card-header">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <h3 class="card-title">Member Management</h3>
                    <button onclick="openModal('addMemberModal')" class="btn btn-primary btn-sm">
                        <i class="fas fa-user-plus"></i> Add Member
                    </button>
                </div>
            </div>
            <div class="card-content" style="padding: 0;">
                <table class="table">
                    <thead>
                        <tr>
                            <th>Member ID</th>
                            <th>Name</th>
                            <th>Contact</th>
                            <th>Membership</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach ($members as $member): ?>
                        <tr>
                            <td><strong><?php echo htmlspecialchars($member['member_id']); ?></strong></td>
                            <td>
                                <div><?php echo htmlspecialchars($member['full_name']); ?></div>
                                <div style="font-size: 0.875rem; color: #666;">Age: <?php echo $member['age']; ?></div>
                            </td>
                            <td>
                                <div style="font-size: 0.875rem;">
                                    <div><?php echo htmlspecialchars($member['phone']); ?></div>
                                    <div style="color: #666;"><?php echo htmlspecialchars($member['address']); ?></div>
                                </div>
                            </td>
                            <td>
                                <div style="font-size: 0.875rem;">
                                    <div><?php echo $member['membership_months']; ?> months</div>
                                    <div style="color: #666;"><?php echo $member['start_date']; ?> - <?php echo $member['end_date']; ?></div>
                                </div>
                            </td>
                            <td>
                                <span class="badge <?php echo $member['is_active'] ? 'badge-success' : 'badge-danger'; ?>">
                                    <?php echo $member['is_active'] ? 'Active' : 'Expired'; ?>
                                </span>
                            </td>
                            <td>
                                <div style="display: flex; gap: 0.5rem;">
                                    <button class="btn btn-outline btn-sm" title="View">
                                        <i class="fas fa-eye"></i>
                                    </button>
                                    <button class="btn btn-outline btn-sm" title="Edit">
                                        <i class="fas fa-edit"></i>
                                    </button>
                                    <a href="?delete_member=<?php echo $member['id']; ?>" 
                                       class="btn btn-danger btn-sm" 
                                       onclick="return confirm('Are you sure you want to delete this member?')"
                                       title="Delete">
                                        <i class="fas fa-trash"></i>
                                    </a>
                                </div>
                            </td>
                        </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Coaches Section -->
        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Coach Management</h3>
            </div>
            <div class="card-content" style="padding: 0;">
                <table class="table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Contact</th>
                            <th>Employment</th>
                            <th>Salary</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach ($coaches as $coach): ?>
                        <tr>
                            <td>
                                <div><strong><?php echo htmlspecialchars($coach['full_name']); ?></strong></div>
                                <div style="font-size: 0.875rem; color: #666;"><?php echo htmlspecialchars($coach['specialization']); ?></div>
                            </td>
                            <td>
                                <div style="font-size: 0.875rem;">
                                    <div><?php echo htmlspecialchars($coach['phone']); ?></div>
                                </div>
                            </td>
                            <td>
                                <div style="font-size: 0.875rem;">
                                    <div>Hired: <?php echo $coach['hire_date']; ?></div>
                                    <div style="color: #666;">Next payment: <?php echo $coach['next_payment_date']; ?></div>
                                </div>
                            </td>
                            <td>
                                <div><strong>$<?php echo number_format($coach['salary']); ?></strong></div>
                            </td>
                            <td>
                                <div style="display: flex; gap: 0.5rem;">
                                    <button class="btn btn-outline btn-sm" title="Edit">
                                        <i class="fas fa-edit"></i>
                                    </button>
                                    <button class="btn btn-danger btn-sm" title="Delete">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </div>
                            </td>
                        </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</main>

<!-- Add Member Modal -->
<div id="addMemberModal" class="modal">
    <div class="modal-content">
        <div class="modal-header">
            <h3 class="modal-title">Add New Member</h3>
            <button class="modal-close" onclick="closeModal('addMemberModal')">&times;</button>
        </div>
        <form method="POST">
            <input type="hidden" name="action" value="add_member">
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <div class="form-group">
                    <label class="form-label">Full Name</label>
                    <input type="text" name="full_name" class="form-input" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Age</label>
                    <input type="number" name="age" class="form-input" required>
                </div>
            </div>
            
            <div class="form-group">
                <label class="form-label">Email</label>
                <input type="email" name="email" class="form-input" required>
            </div>
            
            <div class="form-group">
                <label class="form-label">Phone</label>
                <input type="text" name="phone" class="form-input" required>
            </div>
            
            <div class="form-group">
                <label class="form-label">Address</label>
                <input type="text" name="address" class="form-input" required>
            </div>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <div class="form-group">
                    <label class="form-label">Membership Duration</label>
                    <select name="membership_months" class="form-select" required>
                        <option value="">Select duration</option>
                        <option value="1">1 Month</option>
                        <option value="2">2 Months</option>
                        <option value="3">3 Months</option>
                        <option value="6">6 Months</option>
                        <option value="12">1 Year</option>
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Start Date</label>
                    <input type="date" name="start_date" class="form-input" value="<?php echo date('Y-m-d'); ?>" required>
                </div>
            </div>
            
            <button type="submit" class="btn btn-primary w-full">Add Member</button>
        </form>
    </div>
</div>

<script>
function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
    }
}
</script>

<?php include '../includes/footer.php'; ?>
