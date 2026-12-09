<?php

use Inertia\Testing\AssertableInertia as Assert;

test('selected projects have their own frontend page', function () {
    $response = $this->get(route('projects.show', 'delicias-sn'));

    $response->assertOk();
    $response->assertInertia(fn (Assert $page) => $page
        ->component('frontend/project')
        ->where('projectSlug', 'delicias-sn'),
    );
});

test('unknown projects are not available', function () {
    $response = $this->get(route('projects.show', 'unknown-project'));

    $response->assertNotFound();
});
