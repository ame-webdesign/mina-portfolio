<?php
declare(strict_types=1);

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: ./contact/');
    exit;
}

function clean_line(string $value): string {
    return trim(str_replace(["\r", "\n"], '', $value));
}

$honeypot = trim((string)($_POST['bot-field'] ?? ''));
if ($honeypot !== '') {
    http_response_code(204);
    exit;
}

$name = clean_line((string)($_POST['name'] ?? ''));
$email = clean_line((string)($_POST['email'] ?? ''));
$message = trim((string)($_POST['message'] ?? ''));

if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    $resultTitle = '入力内容をご確認ください';
    $resultMessage = 'お名前、メールアドレス、お問い合わせ内容を正しく入力してください。';
} else {
    $to = 'ame.webd@gmail.com';
    $subject = 'Mina Amenomiya Portfolioからのお問い合わせ';
    $body = "お名前: {$name}\nメールアドレス: {$email}\n\nお問い合わせ内容:\n{$message}\n";
    $headers = [
        'From: Mina Amenomiya Portfolio <no-reply@ame-webdesign.com>',
        "Reply-To: {$email}",
        'Content-Type: text/plain; charset=UTF-8',
    ];

    $sent = mb_send_mail($to, $subject, $body, implode("\r\n", $headers));
    if ($sent) {
        $resultTitle = '送信しました';
        $resultMessage = 'お問い合わせありがとうございます。内容を確認のうえ、ご連絡いたします。';
    } else {
        http_response_code(500);
        $resultTitle = '送信できませんでした';
        $resultMessage = '時間をおいて再度お試しいただくか、メールでお問い合わせください。';
    }
}
?>
<!doctype html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title><?= htmlspecialchars($resultTitle, ENT_QUOTES, 'UTF-8') ?> | Mina Amenomiya Portfolio</title>
  <style>
    body{margin:0;background:#fbfaf7;color:#18313a;font-family:Arial,'Noto Sans JP',sans-serif;letter-spacing:.06em}
    main{min-height:100vh;display:grid;place-content:center;text-align:center;padding:32px}
    h1{font-size:clamp(24px,4vw,40px);font-weight:500;letter-spacing:.14em}
    p{line-height:2}
    a{display:inline-block;margin-top:32px;color:#147b80;text-decoration:none;border-bottom:1px solid currentColor;padding-bottom:4px}
  </style>
</head>
<body>
  <main>
    <h1><?= htmlspecialchars($resultTitle, ENT_QUOTES, 'UTF-8') ?></h1>
    <p><?= htmlspecialchars($resultMessage, ENT_QUOTES, 'UTF-8') ?></p>
    <a href="./contact/">CONTACTページへ戻る</a>
  </main>
</body>
</html>
