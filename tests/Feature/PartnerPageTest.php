<?php

namespace Tests\Feature;

use App\Models\Partner;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PartnerPageTest extends TestCase
{
    use RefreshDatabase;

    public function test_a_visitor_can_open_a_partner_page_with_services_and_contact(): void
    {
        $p = Partner::create(['name' => 'Acme Media', 'about' => 'We place ads.', 'email' => 'hi@acme.test',
            'services' => [['title' => 'Radio', 'description' => 'Spots', 'items' => ['FM']]]]);
        $this->assertSame('acme-media', $p->slug);
        $this->get('/partners/acme-media')->assertOk()->assertInertia(fn (Assert $page) => $page->component('Partner/Show')
            ->where('partner.name', 'Acme Media')->where('partner.email', 'hi@acme.test')->where('partner.services.0.items.0', 'FM'));
        $this->get('/')->assertSee('Acme Media')->assertDontSee('/partners/acme-media', false); // the home strip shows logo and name only
    }

    public function test_a_partner_with_only_a_name_has_no_page_or_link(): void
    {
        Partner::create(['name' => 'Logo Only']);
        $this->get('/partners/logo-only')->assertNotFound();
    }

    public function test_slugs_stay_unique(): void
    {
        $this->assertSame('same', Partner::create(['name' => 'Same'])->slug);
        $this->assertSame('same-2', Partner::create(['name' => 'Same'])->slug);
    }
}
