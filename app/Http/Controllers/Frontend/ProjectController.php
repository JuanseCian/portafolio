<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use Illuminate\Http\Response;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class ProjectController extends Controller
{
    /**
     * @var array<int, string>
     */
    private const PROJECT_SLUGS = [
        'delicias-sn',
        'desarrollo-humano-sn',
    ];

    /**
     * Show a selected project.
     */
    public function show(string $project): InertiaResponse
    {
        abort_unless(in_array($project, self::PROJECT_SLUGS, true), Response::HTTP_NOT_FOUND);

        return Inertia::render('frontend/project', [
            'projectSlug' => $project,
        ]);
    }
}
