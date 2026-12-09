<?php

use App\Mail\ContactRequestReceived;
use Illuminate\Support\Facades\Mail;

test('visitors can send a contact request', function () {
    Mail::fake();

    $response = $this->post(route('contact.store'), [
        'name' => 'Ana Perez',
        'company' => 'Acme',
        'email' => 'ana@example.com',
        'phone' => '+54 9 11 5555 5555',
        'service' => 'Desarrollo web',
        'budget' => 'Por definir',
        'message' => 'Necesitamos una nueva web para presentar nuestro servicio.',
    ]);

    $response->assertRedirect(route('home'));
    $response->assertInertiaFlash('toast', [
        'type' => 'success',
        'message' => 'Recibí tu mensaje. Te voy a contactar pronto.',
    ]);

    $this->assertDatabaseHas('contacts', [
        'name' => 'Ana Perez',
        'email' => 'ana@example.com',
        'service' => 'Desarrollo web',
        'status' => 'new',
    ]);

    Mail::assertSent(
        ContactRequestReceived::class,
        fn (ContactRequestReceived $mail): bool => $mail->hasTo(
            'juansegundocian@gmail.com',
        ) && $mail->hasReplyTo('ana@example.com'),
    );
});

test('contact requests require valid project details', function () {
    $response = $this->post(route('contact.store'), [
        'name' => '',
        'email' => 'not-an-email',
        'service' => '',
        'message' => 'Muy corto',
    ]);

    $response->assertSessionHasErrors(['name', 'email', 'service', 'message']);
    $this->assertDatabaseCount('contacts', 0);
});
