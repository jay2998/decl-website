<?php
session_start();
require_once __DIR__ . '/../config/database.php';

$error = '';

// Handle login
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['login'])) {
    $username = trim($_POST['username'] ?? '');
    $password = $_POST['password'] ?? '';

    $db = getDB();
    $stmt = $db->prepare("SELECT id, username, password FROM admin_users WHERE username = ? LIMIT 1");
    $stmt->bind_param("s", $username);
    $stmt->execute();
    $result = $stmt->get_result();
    $user = $result->fetch_assoc();

    if ($user && password_verify($password, $user['password'])) {
        $_SESSION['admin_id'] = $user['id'];
        $_SESSION['admin_user'] = $user['username'];
        header('Location: ?page=dashboard');
        exit;
    } else {
        $error = 'Invalid username or password';
    }
}

// Logout
if (isset($_GET['logout'])) {
    session_destroy();
    header('Location: ?page=login');
    exit;
}

$page = $_GET['page'] ?? 'login';
$isLoggedIn = isset($_SESSION['admin_id']);
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>DECL Admin Panel</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
<style>
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'Inter', sans-serif; background: #f1f5f9; color: #1e293b; font-size: 14px; }
.container { max-width: 1200px; margin: 0 auto; padding: 24px; }
.header { background: #0f2a44; color: #fff; padding: 16px 24px; display: flex; justify-content: space-between; align-items: center; }
.header h1 { font-size: 18px; }
.header a { color: rgba(255,255,255,0.7); text-decoration: none; font-size: 13px; }
.header a:hover { color: #fff; }
.card { background: #fff; border-radius: 10px; padding: 24px; box-shadow: 0 1px 3px rgba(0,0,0,0.08); margin-bottom: 20px; }
table { width: 100%; border-collapse: collapse; }
th, td { text-align: left; padding: 12px 14px; border-bottom: 1px solid #e2e8f0; font-size: 13px; }
th { background: #f8fafc; font-weight: 600; color: #475569; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; }
.btn { display: inline-block; padding: 8px 18px; border-radius: 6px; font-size: 13px; font-weight: 600; text-decoration: none; border: none; cursor: pointer; }
.btn-danger { background: #ef4444; color: #fff; }
.btn-primary { background: #1a3a5c; color: #fff; }
.btn-primary:hover { background: #0f2a44; }
.form-group { margin-bottom: 16px; }
.form-group label { display: block; font-size: 13px; font-weight: 600; margin-bottom: 4px; }
.form-group input, .form-group textarea, .form-group select { width: 100%; padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 14px; }
.form-group textarea { min-height: 80px; }
.error { background: #fef2f2; color: #b91c1c; padding: 12px 16px; border-radius: 6px; margin-bottom: 16px; font-size: 13px; }
.success { background: #f0fdf4; color: #15803d; padding: 12px 16px; border-radius: 6px; margin-bottom: 16px; font-size: 13px; }
.login-box { max-width: 400px; margin: 80px auto; }
.login-box .card { padding: 32px; }
.login-box h2 { font-size: 22px; margin-bottom: 24px; color: #0f2a44; }
.stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-bottom: 24px; }
.stat-box { background: #fff; border-radius: 10px; padding: 20px; box-shadow: 0 1px 3px rgba(0,0,0,0.08); text-align: center; }
.stat-box .num { font-size: 32px; font-weight: 700; color: #1a3a5c; }
.stat-box .label { font-size: 12px; color: #64748b; margin-top: 4px; }
</style>
</head>
<body>

<?php if (!$isLoggedIn): ?>
<div class="container login-box">
  <div class="card">
    <h2><i class="fa-solid fa-lock" style="margin-right:8px;color:#c8762a"></i>DECL Admin</h2>
    <?php if ($error): ?><div class="error"><?= htmlspecialchars($error) ?></div><?php endif; ?>
    <form method="POST">
      <div class="form-group">
        <label>Username</label>
        <input type="text" name="username" required>
      </div>
      <div class="form-group">
        <label>Password</label>
        <input type="password" name="password" required>
      </div>
      <button type="submit" name="login" class="btn btn-primary" style="width:100%;justify-content:center">Sign In</button>
    </form>
  </div>
</div>
<?php else: ?>

<div class="header">
  <h1><i class="fa-solid fa-hard-hat" style="margin-right:8px;color:#c8762a"></i>DECL Admin</h1>
  <div>
    <span style="font-size:12px;margin-right:16px"><?= htmlspecialchars($_SESSION['admin_user']) ?></span>
    <a href="?logout=1"><i class="fa-solid fa-sign-out-alt"></i> Logout</a>
  </div>
</div>

<div class="container">
  <nav style="margin-bottom:20px">
    <a href="?page=dashboard" class="btn btn-primary" style="margin-right:8px">Dashboard</a>
    <a href="?page=messages" class="btn btn-primary" style="margin-right:8px">Messages</a>
    <a href="?page=testimonials" class="btn btn-primary" style="margin-right:8px">Testimonials</a>
    <a href="https://wa.me/923377486486" target="_blank" class="btn" style="background:#25d366;color:#fff">WhatsApp</a>
  </nav>

  <?php
  $db = getDB();

  if ($page === 'dashboard' || $page === 'login'): ?>
    <div class="stats-grid">
      <?php
      $counts = [
        'Messages' => $db->query("SELECT COUNT(*) AS c FROM contact_messages")->fetch_assoc()['c'],
        'Unread'   => $db->query("SELECT COUNT(*) AS c FROM contact_messages WHERE is_read = FALSE")->fetch_assoc()['c'],
        'Testimonials' => $db->query("SELECT COUNT(*) AS c FROM testimonials WHERE is_active = 1")->fetch_assoc()['c'],
        'Subscribers'  => $db->query("SELECT COUNT(*) AS c FROM subscribers")->fetch_assoc()['c'],
      ];
      foreach ($counts as $label => $num): ?>
        <div class="stat-box">
          <div class="num"><?= $num ?></div>
          <div class="label"><?= $label ?></div>
        </div>
      <?php endforeach; ?>
    </div>
    <div class="card">
      <h3 style="margin-bottom:16px;color:#0f2a44">Recent Messages</h3>
      <?php
      $msgs = $db->query("SELECT id, name, email, subject, created_at, is_read FROM contact_messages ORDER BY created_at DESC LIMIT 5");
      if ($msgs->num_rows > 0): ?>
      <table>
        <tr><th>Name</th><th>Email</th><th>Subject</th><th>Date</th><th>Status</th></tr>
        <?php while ($row = $msgs->fetch_assoc()): ?>
        <tr>
          <td><?= htmlspecialchars($row['name']) ?></td>
          <td><?= htmlspecialchars($row['email']) ?></td>
          <td><?= htmlspecialchars($row['subject']) ?></td>
          <td><?= $row['created_at'] ?></td>
          <td><?= $row['is_read'] ? 'Read' : 'Unread' ?></td>
        </tr>
        <?php endwhile; ?>
      </table>
      <?php else: ?>
      <p style="color:#94a3b8">No messages yet.</p>
      <?php endif; ?>
    </div>

  <?php elseif ($page === 'messages'): ?>
    <div class="card">
      <h3 style="margin-bottom:16px;color:#0f2a44">All Messages</h3>
      <?php
      $allMsgs = $db->query("SELECT * FROM contact_messages ORDER BY created_at DESC");
      if ($allMsgs->num_rows > 0): ?>
      <table>
        <tr><th>Name</th><th>Email</th><th>Phone</th><th>Subject</th><th>Message</th><th>Date</th><th>Action</th></tr>
        <?php while ($row = $allMsgs->fetch_assoc()): ?>
        <tr>
          <td><?= htmlspecialchars($row['name']) ?></td>
          <td><?= htmlspecialchars($row['email']) ?></td>
          <td><?= htmlspecialchars($row['phone']) ?></td>
          <td><?= htmlspecialchars($row['subject']) ?></td>
          <td style="max-width:300px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"><?= htmlspecialchars($row['message']) ?></td>
          <td><?= $row['created_at'] ?></td>
          <td>
            <?php if (!$row['is_read']): ?>
            <a href="?page=mark_read&id=<?= $row['id'] ?>" class="btn btn-primary" style="padding:4px 12px;font-size:11px">Mark Read</a>
            <?php else: ?>
            <span style="color:#22c55e">Read</span>
            <?php endif; ?>
          </td>
        </tr>
        <?php endwhile; ?>
      </table>
      <?php else: ?>
      <p style="color:#94a3b8">No messages.</p>
      <?php endif; ?>
    </div>

  <?php elseif ($page === 'mark_read' && isset($_GET['id'])):
    $stmt = $db->prepare("UPDATE contact_messages SET is_read = TRUE WHERE id = ?");
    $stmt->bind_param("i", $_GET['id']);
    $stmt->execute();
    header('Location: ?page=messages');
    exit;

  elseif ($page === 'testimonials'): ?>
    <div class="card">
      <h3 style="margin-bottom:16px;color:#0f2a44">Active Testimonials</h3>
      <?php
      $tests = $db->query("SELECT * FROM testimonials WHERE is_active = 1 ORDER BY sort_order ASC");
      if ($tests->num_rows > 0): ?>
      <table>
        <tr><th>Name</th><th>Role</th><th>Organization</th><th>Quote</th><th>Rating</th></tr>
        <?php while ($row = $tests->fetch_assoc()): ?>
        <tr>
          <td><?= htmlspecialchars($row['name']) ?></td>
          <td><?= htmlspecialchars($row['role']) ?></td>
          <td><?= htmlspecialchars($row['organization']) ?></td>
          <td style="max-width:350px"><?= htmlspecialchars(mb_substr($row['quote'], 0, 100)) ?>...</td>
          <td><?= str_repeat('⭐', $row['rating']) ?></td>
        </tr>
        <?php endwhile; ?>
      </table>
      <?php else: ?>
      <p style="color:#94a3b8">No testimonials.</p>
      <?php endif; ?>
    </div>
  <?php endif; ?>
</div>
<?php endif; ?>
</body>
</html>
