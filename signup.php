<?php
require_once 'config/database.php';

$error = '';
$success = '';

if ($_POST) {
    $full_name = $_POST['full_name'] ?? '';
    $email = $_POST['email'] ?? '';
    $password = $_POST['password'] ?? '';
    $confirm_password = $_POST['confirm_password'] ?? '';
    $role = $_POST['role'] ?? '';
    
    if ($password !== $confirm_password) {
        $error = 'Passwords do not match';
    } elseif ($full_name && $email && $password && $role) {
        $pdo = getConnection();
        
        // Check if email already exists
        $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
        $stmt->execute([$email]);
        if ($stmt->fetch()) {
            $error = 'Email already exists';
        } else {
            try {
                $hashed_password = password_hash($password, PASSWORD_DEFAULT);
                $stmt = $pdo->prepare("INSERT INTO users (email, password, role) VALUES (?, ?, ?)");
                $stmt->execute([$email, $hashed_password, $role]);
                
                $success = 'Account created successfully! Please login.';
            } catch (Exception $e) {
                $error = 'Error creating account: ' . $e->getMessage();
            }
        }
    } else {
        $error = 'Please fill in all fields';
    }
}

$page_title = 'Sign Up';
include 'includes/header.php';
?>

<main style="min-height: 80vh; display: flex; align-items: center; justify-content: center; background: #f8f9fa;">
    <div class="container">
        <div style="max-width: 400px; margin: 0 auto;">
            <div class="card">
                <div class="card-header text-center">
                    <i class="fas fa-dumbbell" style="font-size: 3rem; color: #3b82f6; margin-bottom: 1rem;"></i>
                    <h2 class="card-title">Join PowerGym</h2>
                    <p class="card-description">Create your account to get started</p>
                </div>
                <div class="card-content">
                    <?php if ($error): ?>
                        <div class="alert alert-error"><?php echo htmlspecialchars($error); ?></div>
                    <?php endif; ?>
                    
                    <?php if ($success): ?>
                        <div class="alert alert-success"><?php echo htmlspecialchars($success); ?></div>
                    <?php endif; ?>
                    
                    <form method="POST">
                        <div class="form-group">
                            <label class="form-label">Account Type</label>
                            <select name="role" class="form-select" required>
                                <option value="">Select account type</option>
                                <option value="admin">👑 Administrator</option>
                                <option value="coach">🏃‍♂️ Coach</option>
                                <option value="member">👤 Member</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Full Name</label>
                            <input type="text" name="full_name" class="form-input" placeholder="Enter your full name" required>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Email</label>
                            <input type="email" name="email" class="form-input" placeholder="Enter your email" required>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Password</label>
                            <input type="password" name="password" class="form-input" placeholder="Create a password" required>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Confirm Password</label>
                            <input type="password" name="confirm_password" class="form-input" placeholder="Confirm your password" required>
                        </div>
                        
                        <button type="submit" class="btn btn-primary w-full">Create Account</button>
                    </form>
                    
                    <div style="margin-top: 1.5rem; text-align: center;">
                        <p style="font-size: 0.875rem; color: #666;">
                            Already have an account? 
                            <a href="/login.php" style="color: #3b82f6; text-decoration: none;">Sign in here</a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</main>

<?php include 'includes/footer.php'; ?>
