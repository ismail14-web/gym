<?php
require_once 'config/database.php';

$error = '';
$success = '';

if ($_POST) {
    $email = $_POST['email'] ?? '';
    $password = $_POST['password'] ?? '';
    $role = $_POST['role'] ?? '';
    
    if ($email && $password && $role) {
        $pdo = getConnection();
        $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ? AND role = ?");
        $stmt->execute([$email, $role]);
        $user = $stmt->fetch();
        
        if ($user && password_verify($password, $user['password'])) {
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['email'] = $user['email'];
            $_SESSION['role'] = $user['role'];
            
            // Redirect based on role
            switch ($role) {
                case 'admin':
                    header('Location: /admin/dashboard.php');
                    break;
                case 'coach':
                    header('Location: /coach/dashboard.php');
                    break;
                case 'member':
                    header('Location: /member/dashboard.php');
                    break;
            }
            exit();
        } else {
            $error = 'Invalid credentials or role mismatch';
        }
    } else {
        $error = 'Please fill in all fields';
    }
}

$page_title = 'Login';
include 'includes/header.php';
?>

<main style="min-height: 80vh; display: flex; align-items: center; justify-content: center; background: #f8f9fa;">
    <div class="container">
        <div style="max-width: 400px; margin: 0 auto;">
            <div class="card">
                <div class="card-header text-center">
                    <i class="fas fa-dumbbell" style="font-size: 3rem; color: #3b82f6; margin-bottom: 1rem;"></i>
                    <h2 class="card-title">Welcome Back</h2>
                    <p class="card-description">Sign in to your PowerGym account</p>
                </div>
                <div class="card-content">
                    <?php if ($error): ?>
                        <div class="alert alert-error"><?php echo htmlspecialchars($error); ?></div>
                    <?php endif; ?>
                    
                    <form method="POST">
                        <div class="form-group">
                            <label class="form-label">Login As</label>
                            <select name="role" class="form-select" required>
                                <option value="">Select your role</option>
                                <option value="admin">👑 Administrator</option>
                                <option value="coach">🏃‍♂️ Coach</option>
                                <option value="member">👤 Member</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Email</label>
                            <input type="email" name="email" class="form-input" placeholder="Enter your email" required>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Password</label>
                            <input type="password" name="password" class="form-input" placeholder="Enter your password" required>
                        </div>
                        
                        <button type="submit" class="btn btn-primary w-full">Sign In</button>
                    </form>
                    
                    <div style="margin-top: 1.5rem; text-align: center;">
                        <p style="font-size: 0.875rem; color: #666;">
                            Don't have an account? 
                            <a href="/signup.php" style="color: #3b82f6; text-decoration: none;">Sign up here</a>
                        </p>
                    </div>
                    
                    <div style="margin-top: 1rem; padding: 1rem; background: #dbeafe; border-radius: 0.5rem;">
                        <p style="font-size: 0.875rem; font-weight: 600; color: #1e40af;">Demo Credentials:</p>
                        <p style="font-size: 0.75rem; color: #1e40af; margin-top: 0.25rem;">
                            Admin: admin@powergym.com / admin123<br>
                            Coach: coach@powergym.com / coach123<br>
                            Member: member@powergym.com / member123
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</main>

<?php include 'includes/footer.php'; ?>
