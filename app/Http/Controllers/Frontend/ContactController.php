<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Http\Requests\Frontend\StoreContactRequest;
use App\Mail\ContactRequestReceived;
use App\Models\Contact;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;

class ContactController extends Controller
{
    /**
     * Store a public contact request.
     */
    public function store(StoreContactRequest $request): RedirectResponse
    {
        $contact = Contact::create($request->validated());

        Mail::to(config('contact.recipient'))->send(
            new ContactRequestReceived($contact),
        );

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => $request->input('language') === 'en'
                ? 'Your message was received. I will get back to you soon.'
                : 'Recibí tu mensaje. Te voy a contactar pronto.',
        ]);

        return to_route('home');
    }
}
