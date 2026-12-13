<?php

test('first visits render the dark appearance', function () {
    $response = $this->get(route('home'));

    $response->assertOk();
    $response->assertSee('class="dark"', false);
});

test('a saved light appearance is respected', function () {
    $response = $this->withUnencryptedCookie('appearance', 'light')->get(route('home'));

    $response->assertOk();
    $response->assertDontSee('class="dark"', false);
});
