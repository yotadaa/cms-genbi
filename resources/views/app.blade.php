<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    {{-- ===== Appearance (tetap) ===== --}}
    <script>
        (function () {
      const appearance = '{{ $appearance ?? "system" }}';
      if (appearance === 'system') {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (prefersDark) document.documentElement.classList.add('dark');
      }
    })();
    </script>

    {{-- ======= BASIC SEO from withViewData() ======= --}}
    <title>{{ $title ?? config('app.name', default: 'GenBI Jambi') }}</title>

    @if(!empty($meta_description))
    <meta name="description" content="{{ $meta_description }}">
    @endif

    @if(!empty($meta_keywords))
    <meta name="keywords" content="{{ $meta_keywords }}">
    @endif

    @if(!empty($robots))
    <meta name="robots" content="{{ $robots }}">
    @endif

    {{-- Canonical --}}
    @if(!empty($canonical))
    <link rel="canonical" href="{{ $canonical }}">
    @endif

    {{-- ======= Open Graph ======= --}}
    <meta property="og:site_name" content="{{ $og_site_name ?? config('app.name', 'GenBI Jambi') }}">
    <meta property="og:type" content="{{ $og_type ?? 'website' }}">
    <meta property="og:title" content="{{ $og_title ?? ($title ?? config('app.name', 'GenBI Jambi')) }}">
    @if(!empty($meta_description))
    <meta property="og:description" content="{{ $meta_description }}">
    @endif
    @if(!empty($canonical))
    <meta property="og:url" content="{{ $canonical }}">
    @endif
    @if(!empty($og_image))
    <meta property="og:image" content="{{ $og_image }}">
    @endif
    @if(!empty($og_locale))
    <meta property="og:locale" content="{{ $og_locale }}">
    @endif

    {{-- Article-specific OG (opsional, diisi ketika type=article) --}}
    @if(!empty($article_published_time))
    <meta property="article:published_time" content="{{ $article_published_time }}">
    @endif
    @if(!empty($article_modified_time))
    <meta property="article:modified_time" content="{{ $article_modified_time }}">
    @endif
    @if(!empty($article_section))
    <meta property="article:section" content="{{ $article_section }}">
    @endif
    @if(!empty($article_tags) && is_array($article_tags))
    @foreach($article_tags as $tag)
    <meta property="article:tag" content="{{ $tag }}">
    @endforeach
    @endif

    {{-- ======= Twitter Card ======= --}}
    <meta name="twitter:card" content="{{ !empty($og_image) ? 'summary_large_image' : 'summary' }}">
    <meta name="twitter:title"
        content="{{ $twitter_title ?? ($og_title ?? ($title ?? config('app.name', 'GenBI Jambi'))) }}">
    @if(!empty($meta_description))
    <meta name="twitter:description" content="{{ $meta_description }}">
    @endif
    @if(!empty($og_image))
    <meta name="twitter:image" content="{{ $og_image }}">
    @endif
    @if(!empty($twitter_site))
    <meta name="twitter:site" content="{{ $twitter_site }}">
    @endif
    @if(!empty($twitter_creator))
    <meta name="twitter:creator" content="{{ $twitter_creator }}">
    @endif

    {{-- ======= Structured Data (JSON-LD) ======= --}}
    @if(!empty($json_ld))
    <script type="application/ld+json">
        {!! json_encode($json_ld, JSON_UNESCAPED_SLASHES|JSON_UNESCAPED_UNICODE) !!}
    </script>
    @endif

    {{-- ===== Icons & Fonts (tetap) ===== --}}
    <link rel="icon" href="/favicon.ico" sizes="any">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="apple-touch-icon" href="/apple-touch-icon.png">
    <link rel="preconnect" href="https://fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />

    {{-- ===== Vite & Inertia ===== --}}
    {{-- Di production, umumnya @viteReactRefresh tidak diperlukan --}}
    @viteReactRefresh
    @vite(['resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
    @routes {{-- ← INI YANG PENTING --}}
    {{-- Inertia Head bisa tetap dipakai untuk head non-SEO (misal preload kecil, dll) --}}
    @inertiaHead
</head>

<body class="">
    @inertia
</body>

</html>