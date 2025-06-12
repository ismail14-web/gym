<?php
require_once '../config/database.php';
requireRole('coach');

$pdo = getConnection();

// Get coach data
$stmt = $pdo->prepare("
    SELECT c.*, u.email 
    FROM coaches c 
    JOIN users u ON c.user_id = u.id 
    WHERE u.id = ?
");
$stmt->execute([$_SESSION['user_id']]);
$coach = $stmt->fetch();

if (!$coach) {
    header('Location: /login.php');
    exit();
}

// Calculate days until payment
$next_payment = new DateTime($coach['next_payment_date']);
$today = new DateTime();
$days_until_payment = max(0, $next_payment->diff($today)->days);
if ($next_payment < $today) {
    $days_until_payment = 0;
}

// Calculate experience in months
$hire_date = new DateTime($coach['hire_date']);
$experience_months = $today->diff($hire_date)->m + ($today->diff($hire_date)->y * 12);

// Get sample clients (in a real app, you'd have a proper relationship)
$sample_clients = [
    ['id' => 1, 'name' => 'John Doe', 'membership_type' => 'Premium', 'next_session' => '2024-12-15', 'status' => 'Active'],
    ['id' => 2, 'name' => 'Jane Smith', 'membership_type' => 'Basic', 'next_session' => '2024-12-16', 'status' => 'Active'],
    ['id' => 3, 'name' => 'Bob Wilson', 'membership_type' => 'Elite', 'next_session' => '2024-12-17', 'status' => 'Active'],
];

$page_title = 'Coach Dashboard';
include '../includes/header.php';
?>

<main>
    <!-- Dashboard Header -->
    <div class="dashboard-header">
        <div class="container">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <h1 class="dashboard-title">Coach Dashboard</h1>
                    <p class="dashboard-subtitle">Welcome back, <?php echo htmlspecialchars($coach['full_name']); ?>!</p>
                </div>
                <div style="display: flex; gap: 1rem; align-items: center;">
                    <span class="badge badge-info">Coach ID: C<?php echo str_pad($coach['id'], 3, '0', STR_PAD_LEFT); ?></span>
                    <a href="/logout.php" class="btn btn-outline btn-sm">
                        <i class="fas fa-sign-out-alt"></i> Logout
                    </a>
                </div>
            </div>
        </div>
    </div>

    <div class="container">
        <!-- Welcome Section -->
        <div style="background: linear-gradient(135deg, #10b981, #3b82f6); border-radius: 0.75rem; padding: 2rem; color: white; margin-bottom: 2rem;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <h2 style="font-size: 2rem; font-weight: bold; margin-bottom: 0.5rem;">Coach Portal</h2>
                    <p style="color: rgba(255,255,255,0.9);">Manage your clients and track your performance.</p>
                </div>
                <i class="fas fa-users" style="font-size: 4rem; color: rgba(255,255,255,0.3);"></i>
            </div>
        </div>

        <!-- Stats Cards -->
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-value" style="color: #3b82f6;"><?php echo count($sample_clients); ?></div>
                <div class="stat-label">Active Clients</div>
                <div style="font-size: 0.75rem; color: #666; margin-top: 0.25rem;">Currently training</div>
            </div>
            
            <div class="stat-card">
                <div class="stat-value" style="color: #10b981;">$<?php echo number_format($coach['salary']); ?></div>
                <div class="stat-label">Monthly Salary</div>
                <div style="font-size: 0.75rem; color: #666; margin-top: 0.25rem;">Next payment in <?php echo $days_until_payment; ?> days</div>
            </div>
            
            <div class="stat-card">
                <div class="stat-value" style="color: #8b5cf6;"><?php echo $experience_months; ?> months</div>
                <div class="stat-label">Experience</div>
                <div style="font-size: 0.75rem; color: #666; margin-top: 0.25rem;">Since <?php echo $coach['hire_date']; ?></div>
            </div>
            
            <div class="stat-card">
                <div class="stat-value" style="color: #f59e0b;"><?php echo htmlspecialchars($coach['specialization']); ?></div>
                <div class="stat-label">Specialization</div>
                <div style="font-size: 0.75rem; color: #666; margin-top: 0.25rem;">Primary focus area</div>
            </div>
        </div>

        <!-- Main Content -->
        <div class="grid grid-cols-2" style="gap: 2rem;">
            <!-- Personal Information -->
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Personal Information</h3>
                    <p class="card-description">Your employment details</p>
                </div>
                <div class="card-content">
                    <div style="display: flex; flex-direction: column; gap: 1rem;">
                        <div>
                            <p style="font-size: 0.875rem; font-weight: 600; color: #666; margin-bottom: 0.25rem;">Full Name</p>
                            <p style="font-size: 1.125rem;"><?php echo htmlspecialchars($coach['full_name']); ?></p>
                        </div>
                        <div>
                            <p style="font-size: 0.875rem; font-weight: 600; color: #666; margin-bottom: 0.25rem;">Email</p>
                            <p style="font-size: 1.125rem;"><?php echo htmlspecialchars($coach['email']); ?></p>
                        </div>
                        <div>
                            <p style="font-size: 0.875rem; font-weight: 600; color: #666; margin-bottom: 0.25rem;">Phone</p>
                            <p style="font-size: 1.125rem;"><?php echo htmlspecialchars($coach['phone']); ?></p>
                        </div>
                        <div>
                            <p style="font-size: 0.875rem; font-weight: 600; color: #666; margin-bottom: 0.25rem;">Hire Date</p>
                            <p style="font-size: 1.125rem;"><?php echo $coach['hire_date']; ?></p>
                        </div>
                        <div>
                            <p style="font-size: 0.875rem; font-weight: 600; color: #666; margin-bottom: 0.25rem;">Specialization</p>
                            <p style="font-size: 1.125rem;"><?php echo htmlspecialchars($coach['specialization']); ?></p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Payment Information -->
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Payment Information</h3>
                    <p class="card-description">Your salary and payment schedule</p>
                </div>
                <div class="card-content">
                    <div style="display: flex; flex-direction: column; gap: 1rem;">
                        <div>
                            <p style="font-size: 0.875rem; font-weight: 600; color: #666; margin-bottom: 0.25rem;">Monthly Salary</p>
                            <p style="font-size: 2rem; font-weight: bold; color: #10b981;">$<?php echo number_format($coach['salary']); ?></p>
                        </div>
                        <div>
                            <p style="font-size: 0.875rem; font-weight: 600; color: #666; margin-bottom: 0.25rem;">Next Payment Date</p>
                            <p style="font-size: 1.125rem;"><?php echo $coach['next_payment_date']; ?></p>
                        </div>
                        <div>
                            <p style="font-size: 0.875rem; font-weight: 600; color: #666; margin-bottom: 0.25rem;">Days Until Payment</p>
                            <p style="font-size: 1.125rem; font-weight: 600;"><?php echo $days_until_payment; ?> days</p>
                        </div>
                    </div>

                    <?php if ($days_until_payment <= 7): ?>
                    <div style="margin-top: 1rem; padding: 1rem; background: #d1fae5; border: 1px solid #10b981; border-radius: 0.5rem;">
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            <i class="fas fa-clock" style="color: #059669;"></i>
                            <p style="font-weight: 600; color: #065f46; margin: 0;">Payment Coming Soon</p>
                        </div>
                        <p style="color: #065f46; font-size: 0.875rem; margin: 0.25rem 0 0 0;">
                            Your next salary payment is scheduled in <?php echo $days_until_payment; ?> days.
                        </p>
                    </div>
                    <?php endif; ?>
                </div>
            </div>

            <!-- Client List -->
            <div class="card" style="grid-column: 1 / -1;">
                <div class="card-header">
                    <h3 class="card-title">My Clients</h3>
                    <p class="card-description">Members you are currently training</p>
                </div>
                <div class="card-content" style="padding: 0;">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Client Name</th>
                                <th>Membership Type</th>
                                <th>Next Session</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php foreach ($sample_clients as $client): ?>
                            <tr>
                                <td style="font-weight: 600;"><?php echo htmlspecialchars($client['name']); ?></td>
                                <td>
                                    <span class="badge badge-info"><?php echo htmlspecialchars($client['membership_type']); ?></span>
                                </td>
                                <td><?php echo $client['next_session']; ?></td>
                                <td>
                                    <span class="badge <?php echo $client['status'] === 'Active' ? 'badge-success' : 'badge-danger'; ?>">
                                        <?php echo $client['status']; ?>
                                    </span>
                                </td>
                            </tr>
                            <?php endforeach; ?>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
</main>

<?php include '../includes/footer.php'; ?>
