<!doctype html>
<html lang="ar" dir="rtl">
<head>
	<meta charset="utf-8" />
	<meta name="viewport" content="width=device-width,initial-scale=1" />
	<title>الصفحة الرئيسية</title>
	<link rel="stylesheet" href="styles.css">
	<!-- أضف قواعد سريعة لصورة الصفحة الرئيسية -->
	<style>
		.main-image{
			display:block;
			max-width:100%;
			height:auto;
			width:100%;
			max-height:60vh; /* اختياري: يحد الارتفاع بالنسبة لارتفاع النافذة */
			object-fit:contain;
			margin:1rem auto;
		}
		@media(min-width:900px){
			.main-image{ width:900px } /* يقيّد العرض على شاشات كبيرة */
		}
	</style>
</head>
<body>
	<button id="theme-toggle" aria-label="تبديل الوضع">🌙</button>
	<header class="nav">
		<a href="index.html">الرئيسية</a>
		<a href="video.html">شرح مقطع فيديو</a>
		<a href="student.html">معلومات الطالب</a>
	</header>

	<main>
		<h1>مرحبا بك في الصفحة الرئيسية</h1>
		<p>اختَر رابطًا أعلاه للانتقال بين الصفحات.</p>

		<!-- أضف الصورة هنا -->
		<img src="as.png" alt="as" class="main-image" />

	</main>

	<script>
		// Apply saved theme immediately (minimize flash)
(function(){
	const saved = localStorage.getItem('theme');
	if(saved === 'dark' || (saved === null && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)){
		document.documentElement.classList.add('dark');
	} else {
		document.documentElement.classList.remove('dark');
	}
})();

document.addEventListener('DOMContentLoaded', () => {
	// Update toggle button icons
	const updateButtons = () => {
		document.querySelectorAll('#theme-toggle').forEach(b => {
			b.textContent = document.documentElement.classList.contains('dark') ? '☀️' : '🌙';
		});
	};
	updateButtons();

	// Delegate click for all pages
	document.body.addEventListener('click', e => {
		if(e.target && e.target.id === 'theme-toggle'){
			const isDark = document.documentElement.classList.toggle('dark');
			localStorage.setItem('theme', isDark ? 'dark' : 'light');
			updateButtons();
		}
	});
});
	</script>
</body>
</html>