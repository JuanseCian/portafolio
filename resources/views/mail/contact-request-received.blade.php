<x-mail::message>
# Nueva consulta desde tu sitio

**Nombre:** {{ $contact->name }}

**Empresa:** {{ $contact->company ?: 'No indicada' }}

**Email:** [{{ $contact->email }}](mailto:{{ $contact->email }})

**Teléfono:** {{ $contact->phone ?: 'No indicado' }}

**Servicio:** {{ $contact->service }}

**Presupuesto:** {{ $contact->budget ?: 'No indicado' }}

## Mensaje

{{ $contact->message }}

Responder a {{ $contact->name }} directamente desde este email.
</x-mail::message>
