<?php
require_once '../config/database.php';
requireRole('member');

$pdo = getConnection();

// Get member data
$stmt = $pdo->prepare("
    SELECT m.*, u.email 
    FROM members m 
    JOIN users u ON m.user_id = u.id 
    WHERE u.id = ?
");
$stmt->execute([$_SESSION['user_id']]);
$member = $stmt->fetch();

if (!$member) {
    header('Location: /login.php');
    exit();
}

// Calculate days remaining
$end_date = new DateTime($member['end_date']);
$today = new DateTime();
$days_remaining = max(0, $end_date->diff($today)->days);
if ($end_date < $today) {
    $days_remaining = 0;
}

// Calculate progress
$start_date = new DateTime($member['start_date']);
$total_days = $end_date->diff($start_date)->days;
$elapsed_days = $today->diff($start_date)->days;
$progress_percentage = $total_days > 0 ? min(100, max(0, ($elapsed_days / $total_days) * 100)) : 0;

$page_title = 'Member Dashboard';
include '../includes/header.php';
?>

<main>
    <!-- Dashboard Header -->
    <div class="dashboard-header">
        <div class="container">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <h1 class="dashboard-title">Member Dashboard</h1>
                    <p class="dashboard-subtitle">Welcome back, <?php echo htmlspecialchars($member['full_name']); ?>!</p>
                </div>
                <div style="display: flex; gap: 1rem; align-items: center;">
                    <span class="badge <?php echo $member['is_active'] ? 'badge-success' : 'badge-danger'; ?>">
                        <?php echo $member['is_active'] ? 'Active Member' : 'Membership Expired'; ?>
                    </span>
                    <a href="/logout.php" class="btn btn-outline btn-sm">
                        <i class="fas fa-sign-out-alt"></i> Logout
                    </a>
                </div>
            </div>
        </div>
    </div>

    <div class="container">
        <!-- Welcome Section -->
        <div style="background: linear-gradient(135deg, #3b82f6, #8b5cf6); border-radius: 0.75rem; padding: 2rem; color: white; margin-bottom: 2rem;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <h2 style="font-size: 2rem; font-weight: bold; margin-bottom: 0.5rem;">Welcome to PowerGym!</h2>
                    <p style="color: rgba(255,255,255,0.9);">Keep pushing your limits and achieve your fitness goals.</p>
                </div>
                <i class="fas fa-dumbbell" style="font-size: 4rem; color: rgba(255,255,255,0.3);"></i>
            </div>
        </div>

        <!-- Stats Cards -->
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-value" style="color: <?php echo $member['is_active'] ? '#10b981' : '#ef4444'; ?>;">
                    <?php echo $member['is_active'] ? 'Active' : 'Expired'; ?>
                </div>
                <div class="stat-label">Membership Status</div>
                <div style="font-size: 0.75rem; color: #666; margin-top: 0.25rem;">Premium Membership</div>
            </div>
            
            <div class="stat-card">
                <div class="stat-value" style="color: #3b82f6;"><?php echo $days_remaining; ?></div>
                <div class="stat-label">Days Remaining</div>
                <div style="font-size: 0.75rem; color: #666; margin-top: 0.25rem;">Until <?php echo $member['end_date']; ?></div>
            </div>
            
            <div class="stat-card">
                <div class="stat-value" style="color: #8b5cf6;"><?php echo htmlspecialchars($member['member_id']); ?></div>
                <div class="stat-label">Member ID</div>
                <div style="font-size: 0.75rem; color: #666; margin-top: 0.25rem;">Your unique identifier</div>
            </div>
        </div>

        <!-- Main Content -->
        <div class="grid grid-cols-2" style="gap: 2rem;">
            <!-- Membership Details -->
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Membership Details</h3>
                    <p class="card-description">Your current membership information</p>
                </div>
                <div class="card-content">
                    <div style="margin-bottom: 1.5rem;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                            <span style="font-weight: 600;">Membership Progress</span>
                            <span style="color: #666; font-size: 0.875rem;"><?php echo round($progress_percentage); ?>% Complete</span>
                        </div>
                        <div style="width: 100%; background: #e5e7eb; border-radius: 9999px; height: 0.5rem;">
                            <div style="background: #3b82f6; height: 0.5rem; border-radius: 9999px; width: <?php echo $progress_percentage; ?>%;"></div>
                        </div>
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; padding-top: 1rem;">
                        <div>
                            <p style="font-size: 0.875rem; font-weight: 600; color: #666; margin-bottom: 0.25rem;">Start Date</p>
                            <p style="font-size: 1.125rem; font-weight: 600;"><?php echo $member['start_date']; ?></p>
                        </div>
                        <div>
                            <p style="font-size: 0.875rem; font-weight: 600; color: #666; margin-bottom: 0.25rem;">End Date</p>
                            <p style="font-size: 1.125rem; font-weight: 600;"><?php echo $member['end_date']; ?></p>
                        </div>
                        <div>
                            <p style="font-size: 0.875rem; font-weight: 600; color: #666; margin-bottom: 0.25rem;">Duration</p>
                            <p style="font-size: 1.125rem; font-weight: 600;"><?php echo $member['membership_months']; ?> months</p>
                        </div>
                        <div>
                            <p style="font-size: 0.875rem; font-weight: 600; color: #666; margin-bottom: 0.25rem;">Type</p>
                            <p style="font-size: 1.125rem; font-weight: 600;">Premium</p>
                        </div>
                    </div>

                    <?php if ($days_remaining <= 30 && $member['is_active']): ?>
                    <div style="margin-top: 1rem; padding: 1rem; background: #fef3c7; border: 1px solid #f59e0b; border-radius: 0.5rem;">
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            <i class="fas fa-clock" style="color: #d97706;"></i>
                            <p style="font-weight: 600; color: #92400e; margin: 0;">Membership Expiring Soon</p>
                        </div>
                        <p style="color: #92400e; font-size: 0.875rem; margin: 0.25rem 0 0 0;">
                            Your membership expires in <?php echo $days_remaining; ?> days. Contact the gym to renew.
                        </p>
                    </div>
                    <?php endif; ?>

                    <?php if (!$member['is_active']): ?>
                    <div style="margin-top: 1rem; padding: 1rem; background: #fee2e2; border: 1px solid #ef4444; border-radius: 0.5rem;">
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            <i class="fas fa-exclamation-triangle" style="color: #dc2626;"></i>
                            <p style="font-weight: 600; color: #991b1b; margin: 0;">Membership Expired</p>
                        </div>
                        <p style="color: #991b1b; font-size: 0.875rem; margin: 0.25rem 0 0 0;">
                            Your membership has expired. Please contact the gym to renew your membership.
                        </p>
                    </div>
                    <?php endif; ?>
                </div>
            </div>

            <!-- Personal Information -->
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Personal Information</h3>
                    <p class="card-description">Your profile details</p>
                </div>
                <div class="card-content">
                    <div style="display: flex; flex-direction: column; gap: 1rem;">
                        <div>
                            <p style="font-size: 0.875rem; font-weight: 600; color: #666; margin-bottom: 0.25rem;">Full Name</p>
                            <p style="font-size: 1.125rem;"><?php echo htmlspecialchars($member['full_name']); ?></p>
                        </div>
                        <div>
                            <p style="font-size: 0.875rem; font-weight: 600; color: #666; margin-bottom: 0.25rem;">Email</p>
                            <p style="font-size: 1.125rem;"><?php echo htmlspecialchars($member['email']); ?></p>
                        </div>
                        <div>
                            <p style="font-size: 0.875rem; font-weight: 600; color: #666; margin-bottom: 0.25rem;">Phone</p>
                            <p style="font-size: 1.125rem;"><?php echo htmlspecialchars($member['phone']); ?></p>
                        </div>
                        <div>
                            <p style="font-size: 0.875rem; font-weight: 600; color: #666; margin-bottom: 0.25rem;">Address</p>
                            <p style="font-size: 1.125rem;"><?php echo htmlspecialchars($member['address']); ?></p>
                        </div>
                        <div>
                            <p style="font-size: 0.875rem; font-weight: 600; color: #666; margin-bottom: 0.25rem;">Age</p>
                            <p style="font-size: 1.125rem;"><?php echo $member['age']; ?> years old</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Quick Actions -->
            <div class="card" style="grid-column: 1 / -1;">
                <div class="card-header">
                    <h3 class="card-title">Quick Actions</h3>
                    <p class="card-description">Manage your membership and profile</p>
                </div>
                <div class="card-content">
                    <div class="grid grid-cols-3" style="gap: 1rem;">
                        <button class="btn btn-outline" style="height: 5rem; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.5rem;">
                            <i class="fas fa-calendar-alt" style="font-size: 1.5rem;"></i>
                            <span>View Classes</span>
                        </button>
                        <button class="btn btn-outline" style="height: 5rem; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.5rem;">
                            <i class="fas fa-dumbbell" style="font-size: 1.5rem;"></i>
                            <span>Book Session</span>
                        </button>
                        <button class="btn btn-outline" style="height: 5rem; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.5rem;">
                            <i class="fas fa-user-edit" style="font-size: 1.5rem;"></i>
                            <span>Update Profile</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</main>

<?php include '../includes/footer.php'; ?>
