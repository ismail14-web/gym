<?php
require_once 'config/database.php';
$page_title = 'Home';
include 'includes/header.php';
?>

<main>
    <!-- Hero Section -->
    <section class="hero">
        <div class="hero-content">
            <h1>Transform Your<br><span class="highlight">Body & Mind</span></h1>
            <p>Join PowerGym and unlock your potential with state-of-the-art equipment, expert trainers, and a supportive community.</p>
            <div class="hero-actions">
                <a href="/signup.php" class="btn btn-primary">Start Your Journey</a>
                <a href="/login.php" class="btn btn-outline">Member Login</a>
            </div>
        </div>
    </section>

    <!-- Features Section -->
    <section class="section" style="background: #f8f9fa;">
        <div class="container">
            <h2 class="section-title">Why Choose PowerGym?</h2>
            <p class="section-description">We provide everything you need to achieve your fitness goals in a supportive environment.</p>
            
            <div class="grid grid-cols-3">
                <div class="card">
                    <div class="card-content text-center">
                        <i class="fas fa-dumbbell" style="font-size: 3rem; color: #3b82f6; margin-bottom: 1rem;"></i>
                        <h3 class="card-title">Modern Equipment</h3>
                        <p>State-of-the-art fitness equipment from leading brands, regularly maintained and updated.</p>
                    </div>
                </div>
                
                <div class="card">
                    <div class="card-content text-center">
                        <i class="fas fa-users" style="font-size: 3rem; color: #3b82f6; margin-bottom: 1rem;"></i>
                        <h3 class="card-title">Expert Trainers</h3>
                        <p>Certified personal trainers ready to help you achieve your goals safely and effectively.</p>
                    </div>
                </div>
                
                <div class="card">
                    <div class="card-content text-center">
                        <i class="fas fa-trophy" style="font-size: 3rem; color: #3b82f6; margin-bottom: 1rem;"></i>
                        <h3 class="card-title">Proven Results</h3>
                        <p>Join thousands of members who have transformed their lives with our proven programs.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Services Section -->
    <section class="section">
        <div class="container">
            <h2 class="section-title">Our Services</h2>
            <p class="section-description">Comprehensive fitness solutions for every goal</p>
            
            <div class="grid grid-cols-4">
                <div class="card">
                    <div class="card-content">
                        <h3 class="card-title"><i class="fas fa-check-circle" style="color: #10b981;"></i> Personal Training</h3>
                        <p>One-on-one sessions with certified trainers</p>
                        <span class="badge badge-info">From $50/session</span>
                    </div>
                </div>
                
                <div class="card">
                    <div class="card-content">
                        <h3 class="card-title"><i class="fas fa-users" style="color: #10b981;"></i> Group Classes</h3>
                        <p>High-energy group fitness classes</p>
                        <span class="badge badge-success">Included in membership</span>
                    </div>
                </div>
                
                <div class="card">
                    <div class="card-content">
                        <h3 class="card-title"><i class="fas fa-apple-alt" style="color: #10b981;"></i> Nutrition Coaching</h3>
                        <p>Personalized meal plans and guidance</p>
                        <span class="badge badge-info">From $30/session</span>
                    </div>
                </div>
                
                <div class="card">
                    <div class="card-content">
                        <h3 class="card-title"><i class="fas fa-clock" style="color: #10b981;"></i> 24/7 Access</h3>
                        <p>Work out on your schedule</p>
                        <span class="badge badge-warning">Premium members</span>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Membership Plans -->
    <section class="section" style="background: #f8f9fa;">
        <div class="container">
            <h2 class="section-title">Membership Plans</h2>
            <p class="section-description">Choose the plan that fits your lifestyle</p>
            
            <div class="grid grid-cols-3">
                <div class="card">
                    <div class="card-header text-center">
                        <h3 class="card-title">Basic</h3>
                        <div style="font-size: 2rem; font-weight: bold; color: #3b82f6;">$29<span style="font-size: 1rem; color: #666;">/month</span></div>
                    </div>
                    <div class="card-content">
                        <ul style="list-style: none; padding: 0;">
                            <li style="margin-bottom: 0.5rem;"><i class="fas fa-check" style="color: #10b981; margin-right: 0.5rem;"></i> Gym access during business hours</li>
                            <li style="margin-bottom: 0.5rem;"><i class="fas fa-check" style="color: #10b981; margin-right: 0.5rem;"></i> Basic equipment access</li>
                            <li style="margin-bottom: 0.5rem;"><i class="fas fa-check" style="color: #10b981; margin-right: 0.5rem;"></i> Locker room access</li>
                        </ul>
                        <a href="/signup.php" class="btn btn-primary w-full">Choose Basic</a>
                    </div>
                </div>
                
                <div class="card" style="border: 2px solid #3b82f6; position: relative;">
                    <div style="position: absolute; top: -10px; left: 50%; transform: translateX(-50%); background: #3b82f6; color: white; padding: 0.25rem 1rem; border-radius: 1rem; font-size: 0.75rem; font-weight: bold;">Most Popular</div>
                    <div class="card-header text-center">
                        <h3 class="card-title">Premium</h3>
                        <div style="font-size: 2rem; font-weight: bold; color: #3b82f6;">$49<span style="font-size: 1rem; color: #666;">/month</span></div>
                    </div>
                    <div class="card-content">
                        <ul style="list-style: none; padding: 0;">
                            <li style="margin-bottom: 0.5rem;"><i class="fas fa-check" style="color: #10b981; margin-right: 0.5rem;"></i> 24/7 gym access</li>
                            <li style="margin-bottom: 0.5rem;"><i class="fas fa-check" style="color: #10b981; margin-right: 0.5rem;"></i> All equipment access</li>
                            <li style="margin-bottom: 0.5rem;"><i class="fas fa-check" style="color: #10b981; margin-right: 0.5rem;"></i> Group classes included</li>
                            <li style="margin-bottom: 0.5rem;"><i class="fas fa-check" style="color: #10b981; margin-right: 0.5rem;"></i> Guest passes (2/month)</li>
                        </ul>
                        <a href="/signup.php" class="btn btn-primary w-full">Choose Premium</a>
                    </div>
                </div>
                
                <div class="card">
                    <div class="card-header text-center">
                        <h3 class="card-title">Elite</h3>
                        <div style="font-size: 2rem; font-weight: bold; color: #3b82f6;">$79<span style="font-size: 1rem; color: #666;">/month</span></div>
                    </div>
                    <div class="card-content">
                        <ul style="list-style: none; padding: 0;">
                            <li style="margin-bottom: 0.5rem;"><i class="fas fa-check" style="color: #10b981; margin-right: 0.5rem;"></i> Everything in Premium</li>
                            <li style="margin-bottom: 0.5rem;"><i class="fas fa-check" style="color: #10b981; margin-right: 0.5rem;"></i> Personal training sessions (2/month)</li>
                            <li style="margin-bottom: 0.5rem;"><i class="fas fa-check" style="color: #10b981; margin-right: 0.5rem;"></i> Nutrition consultation</li>
                            <li style="margin-bottom: 0.5rem;"><i class="fas fa-check" style="color: #10b981; margin-right: 0.5rem;"></i> Priority booking</li>
                        </ul>
                        <a href="/signup.php" class="btn btn-primary w-full">Choose Elite</a>
                    </div>
                </div>
            </div>
        </div>
    </section>
</main>

<?php include 'includes/footer.php'; ?>
