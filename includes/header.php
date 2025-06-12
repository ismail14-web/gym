<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo isset($page_title) ? $page_title . ' - ' : ''; ?>PowerGym</title>
    <link rel="stylesheet" href="/css/style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
</head>
<body>
    <header class="header">
        <div class="container">
            <div class="nav-brand">
                <i class="fas fa-dumbbell"></i>
                <span>PowerGym</span>
            </div>
            <nav class="nav-menu">
                <a href="/">Home</a>
                <a href="/about.php">About</a>
                <a href="/services.php">Services</a>
                <a href="/contact.php">Contact</a>
            </nav>
            <div class="nav-actions">
                <?php if (isLoggedIn()): ?>
                    <a href="/<?php echo $_SESSION['role']; ?>/dashboard.php" class="btn btn-primary">Dashboard</a>
                    <a href="/logout.php" class="btn btn-outline">Logout</a>
                <?php else: ?>
                    <a href="/login.php" class="btn btn-outline">Login</a>
                    <a href="/signup.php" class="btn btn-primary">Sign Up</a>
                <?php endif; ?>
            </div>
        </div>
    </header>
