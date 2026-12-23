<?php
namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;
use Inertia\Inertia;

class NewsController extends Controller
{
    public function index(Request $request)
    {
        return Inertia::render('News/Index', [
            'posts' => Post::published()->when($request->category, fn ($q, $c) => $q->where('category', $c))
                ->latest('published_at')->paginate(9)->withQueryString()->through(fn ($p) => $p->card()),
            'categories' => Post::published()->distinct()->orderBy('category')->pluck('category'),
            'filters' => $request->only('category'),
        ]);
    }

    public function show(Post $post)
    {
        abort_unless($post->status === 'published' && $post->published_at <= now(), 404);
        return Inertia::render('News/Show', ['post' => $post->card() + ['body' => $post->body, 'company' => $post->company?->name, 'company_slug' => $post->company?->slug, 'published' => $post->published_at->format('j M Y')]]);
    }
}
