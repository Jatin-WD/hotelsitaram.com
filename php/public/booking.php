<?php
declare(strict_types=1);
require dirname(__DIR__) . '/src/bootstrap.php';
session_start();
$message=''; $error='';
if ($_SERVER['REQUEST_METHOD']==='POST') {
    try {
        csrf_check();
        $in=$_POST['check_in']??''; $out=$_POST['check_out']??''; $name=trim($_POST['name']??''); $email=strtolower(trim($_POST['email']??''));
        $start=DateTimeImmutable::createFromFormat('!Y-m-d',$in); $end=DateTimeImmutable::createFromFormat('!Y-m-d',$out);
        if (!$start || !$end || $end <= $start || $start < new DateTimeImmutable('today') || $name==='' || !filter_var($email,FILTER_VALIDATE_EMAIL)) throw new RuntimeException('Please enter valid dates and guest details.');
        $pdo=db(); $pdo->beginTransaction();
        $rooms=$pdo->prepare("SELECT r.id,c.base_price FROM rooms r JOIN room_categories c ON c.id=r.category_id WHERE r.status='ACTIVE' AND c.active=1 AND NOT EXISTS (SELECT 1 FROM booking_rooms br JOIN bookings b ON b.id=br.booking_id WHERE br.room_id=r.id AND b.status IN ('HOLD','CONFIRMED','CHECKED_IN') AND b.check_in < ? AND b.check_out > ?) LIMIT 1 FOR UPDATE");
        $rooms->execute([$out,$in]); $room=$rooms->fetch(); if (!$room) throw new RuntimeException('No room is available for those dates.');
        $guest=$pdo->prepare('SELECT id FROM guests WHERE email=? LIMIT 1'); $guest->execute([$email]); $guestId=$guest->fetchColumn();
        if (!$guestId) { $guestId='gst_'.bin2hex(random_bytes(10)); $pdo->prepare('INSERT INTO guests(id,name,email) VALUES(?,?,?)')->execute([$guestId,$name,$email]); }
        $nights=(int)$end->diff($start)->days; $total=(int)$room['base_price']*$nights; $bookingId='bok_'.bin2hex(random_bytes(10)); $reference='HSR-'.strtoupper(bin2hex(random_bytes(4)));
        $pdo->prepare('INSERT INTO bookings(id,reference,check_in,check_out,status,total_minor,guest_id) VALUES(?,?,?,?,?,?,?)')->execute([$bookingId,$reference,$in,$out,'HOLD',$total,$guestId]);
        $pdo->prepare('INSERT INTO booking_rooms(id,booking_id,room_id,nightly_rate_minor) VALUES(?,?,?,?)')->execute(['bkr_'.bin2hex(random_bytes(10)),$bookingId,$room['id'],$room['base_price']]);
        $invoiceNumber='INV-'.date('Ym').'-'.strtoupper(bin2hex(random_bytes(3)));
        $pdo->prepare('INSERT INTO invoices(id,number,booking_id,subtotal_minor,tax_minor,total_minor) VALUES(?,?,?,?,?,?)')->execute(['inv_'.bin2hex(random_bytes(10)),$invoiceNumber,$bookingId,$total,0,$total]);
        $pdo->commit(); $message="Reservation hold created: {$reference}. Complete payment or contact the hotel to confirm.";
    } catch(Throwable $e) { if (isset($pdo) && $pdo instanceof PDO && $pdo->inTransaction()) $pdo->rollBack(); $error=$e->getMessage(); }
}
?><!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Book your stay</title><style>body{margin:0;background:#faf8f3;color:#193c35;font:16px Arial;display:grid;place-items:center;min-height:100vh}.card{background:#fff;border:1px solid #e6e3dc;padding:32px;max-width:650px;width:calc(100% - 44px)}h1{font:38px Georgia}form{display:grid;gap:15px}label{color:#727970}input{display:block;width:100%;padding:12px;margin-top:7px;border:1px solid #e6e3dc;box-sizing:border-box}.button{background:#193c35;color:#fff;border:0;padding:13px 20px;cursor:pointer}.error{color:#9b2c2c;background:#fff0f0;padding:12px}.success{color:#17643c;background:#effaf2;padding:12px}</style></head><body><main class="card"><h1>Book your stay</h1><?php if($error): ?><p class="error"><?= e($error) ?></p><?php endif; ?><?php if($message): ?><p class="success"><?= e($message) ?></p><?php endif; ?><form method="post"><input type="hidden" name="_csrf" value="<?= e(csrf_token()) ?>"><label>Check-in<input type="date" name="check_in" min="<?= date('Y-m-d') ?>" required></label><label>Check-out<input type="date" name="check_out" min="<?= date('Y-m-d',strtotime('+1 day')) ?>" required></label><label>Full name<input name="name" required></label><label>Email<input type="email" name="email" required></label><button class="button">Check availability & reserve</button></form></main></body></html>
