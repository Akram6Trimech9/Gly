import { ChangeDetectionStrategy, Component } from '@angular/core';
import {  HeaderSectionComponent } from '../../shared/headerSection/headerSection';

@Component({
  selector: 'app-home',
  imports: [HeaderSectionComponent],
  template: ` 
<!-- ── Hero ── -->

<app-header-section></app-header-section>

<!-- ── Features Strip ── -->
<div class="features-strip">
    <div class="container">
        <div class="row">
            <div class="col-lg-4">
                <div class="feature-badge">
                    <div class="feature-badge-icon"><i class="fa fa-leaf"></i></div>
                    <div class="feature-badge-text">
                        <h6>100% Natural</h6>
                        <span>Pure glycerin base formula</span>
                    </div>
                </div>
            </div>
            <div class="col-lg-4">
                <div class="feature-badge">
                    <div class="feature-badge-icon"><i class="fa fa-tint"></i></div>
                    <div class="feature-badge-text">
                        <h6>Deep Moisturizing</h6>
                        <span>24-hour skin hydration</span>
                    </div>
                </div>
            </div>
            <div class="col-lg-4">
                <div class="feature-badge">
                    <div class="feature-badge-icon"><i class="fa fa-shield-alt"></i></div>
                    <div class="feature-badge-text">
                        <h6>Hypoallergenic</h6>
                        <span>Safe for all skin types</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<!-- ── About ── -->
<section class="about-section">
    <div class="container">
        <div class="row align-items-center g-5">
            <div class="col-lg-6">
                <div class="about-img-wrap pe-lg-4">
                    <svg viewBox="0 0 400 480" style="width:100%;border-radius:24px;box-shadow:0 24px 60px rgba(204,0,24,.15)" xmlns="http://www.w3.org/2000/svg">
                        <rect width="400" height="480" rx="24" fill="#ffeaea"/>
                        <ellipse cx="200" cy="240" rx="130" ry="170" fill="white" opacity=".6"/>
                        <rect x="120" y="100" width="160" height="280" rx="24" fill="white" opacity=".9"/>
                        <rect x="145" y="80" width="110" height="44" rx="10" fill="#CC0018" opacity=".15"/>
                        <rect x="155" y="88" width="90" height="28" rx="7" fill="#CC0018"/>
                        <text x="200" y="107" text-anchor="middle" fill="white" font-size="11" font-family="serif" font-weight="bold">GLYSOLID</text>
                        <ellipse cx="200" cy="250" rx="55" ry="80" fill="#ffd5d5"/>
                        <text x="200" y="232" text-anchor="middle" fill="#CC0018" font-size="22" font-family="serif" font-weight="bold">GLY</text>
                        <text x="200" y="258" text-anchor="middle" fill="#CC0018" font-size="22" font-family="serif" font-weight="bold">SOLID</text>
                        <text x="200" y="280" text-anchor="middle" fill="#999" font-size="10">GLYCERIN CREAM</text>
                    </svg>
                    <div class="about-badge">
                        <strong>50+</strong>
                        <span>Years of trust</span>
                    </div>
                </div>
            </div>
            <div class="col-lg-6">
                <div class="ps-lg-4">
                    <span class="section-label">Our Story</span>
                    <h2 class="section-title">Healthy Skin Is a <em>Symbol of Beauty</em></h2>
                    <div class="divider"></div>
                    <p class="text-muted mb-4" style="line-height:1.9">For over five decades, Glysolid has been trusted by families worldwide. Our pure glycerin formula locks in moisture, repairs dry skin, and leaves a silky-smooth finish that lasts all day long.</p>
                    <p class="text-muted mb-5" style="line-height:1.9">Dermatologically tested and free from harsh chemicals — Glysolid is gentle enough for the whole family, from newborns to grandparents.</p>
                    <a href="#" class="btn-red">Discover Our Range</a>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- ── Deal ── -->
<section class="deal-section">
    <div class="container">
        <div class="row align-items-center g-5">
            <div class="col-lg-6">
                <svg viewBox="0 0 400 480" style="width:90%;max-width:380px;display:block;margin:auto;animation:float 5s ease-in-out infinite" xmlns="http://www.w3.org/2000/svg">
                    <ellipse cx="200" cy="440" rx="100" ry="18" fill="rgba(0,0,0,.15)"/>
                    <rect x="100" y="80" width="200" height="340" rx="28" fill="white"/>
                    <rect x="135" y="56" width="130" height="52" rx="12" fill="#eee"/>
                    <rect x="148" y="64" width="104" height="36" rx="8" fill="#CC0018"/>
                    <text x="200" y="87" text-anchor="middle" fill="white" font-size="13" font-family="serif" font-weight="bold">GLYSOLID</text>
                    <ellipse cx="200" cy="270" rx="68" ry="100" fill="#ffeaea"/>
                    <text x="200" y="246" text-anchor="middle" fill="#CC0018" font-size="26" font-family="serif" font-weight="bold">GLY</text>
                    <text x="200" y="278" text-anchor="middle" fill="#CC0018" font-size="26" font-family="serif" font-weight="bold">SOLID</text>
                    <text x="200" y="305" text-anchor="middle" fill="#aaa" font-size="11">500 ml · Special Edition</text>
                    <rect x="118" y="370" width="164" height="30" rx="8" fill="#CC0018" opacity=".12"/>
                    <text x="200" y="390" text-anchor="middle" fill="#CC0018" font-size="10">Intensive Glycerin Formula</text>
                </svg>
            </div>
            <div class="col-lg-6">
                <div class="deal-card">
                    <div class="deal-tag">Natural &amp; Organic</div>
                    <h2 style="font-size:1.8rem;margin-bottom:4px">Deals of the Day</h2>
                    <div class="deal-price">$24.99</div>
                    <h6 style="color:#666;font-weight:400;margin-bottom:8px">Glysolid Glycerin Cream 500ml</h6>
                    <p style="font-size:.88rem;color:#888;margin-bottom:20px">Intensive moisturizer with pure glycerin, perfect for dry and sensitive skin.</p>
                    <div class="countdown">
                        <div class="cdt-block"><span class="num" id="cdt-days">00</span><span class="lbl">Days</span></div>
                        <div class="cdt-block"><span class="num" id="cdt-hours">00</span><span class="lbl">Hrs</span></div>
                        <div class="cdt-block"><span class="num" id="cdt-minutes">00</span><span class="lbl">Min</span></div>
                        <div class="cdt-block"><span class="num" id="cdt-seconds">00</span><span class="lbl">Sec</span></div>
                    </div>
                    <a href="#" class="btn-red" style="display:inline-block;padding:13px 36px">Shop Now</a>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- ── Benefits ── -->
<section class="benefits-section">
    <div class="container">
        <div class="text-center mb-60" style="margin-bottom:60px">
            <span class="section-label">Why Glysolid</span>
            <h2 class="section-title">Best Benefits Of Our <em>Glycerin Skincare</em></h2>
            <div class="divider divider-center"></div>
            <p class="text-muted mx-auto" style="max-width:520px">Carefully formulated to give your skin everything it needs — hydration, protection, and a natural healthy glow.</p>
        </div>
        <div class="row g-4 align-items-center">
            <div class="col-lg-4">
                <div class="d-flex flex-column gap-4">
                    <div class="benefit-item">
                        <div class="benefit-icon"><i class="fa fa-leaf"></i></div>
                        <div>
                            <h6>100% Natural Ingredients</h6>
                            <p>Pure glycerin sourced from natural vegetable oils, free from parabens and artificial additives.</p>
                        </div>
                    </div>
                    <div class="benefit-item">
                        <div class="benefit-icon"><i class="fa fa-tint"></i></div>
                        <div>
                            <h6>Deep Skin Hydration</h6>
                            <p>Penetrates skin layers to deliver lasting moisture for up to 24 hours after application.</p>
                        </div>
                    </div>
                    <div class="benefit-item">
                        <div class="benefit-icon"><i class="fa fa-shield-alt"></i></div>
                        <div>
                            <h6>Anti-Dryness Protection</h6>
                            <p>Creates a protective barrier that shields skin from harsh environmental conditions.</p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-lg-4 text-center d-none d-lg-block">
                <svg viewBox="0 0 300 420" style="width:100%;max-width:280px;animation:float 5s ease-in-out infinite" xmlns="http://www.w3.org/2000/svg">
                    <ellipse cx="150" cy="400" rx="80" ry="14" fill="rgba(204,0,24,.1)"/>
                    <rect x="60" y="60" width="180" height="320" rx="28" fill="white" stroke="#f0e0e0" stroke-width="2"/>
                    <rect x="95" y="38" width="110" height="44" rx="10" fill="#f5f5f5"/>
                    <rect x="107" y="46" width="86" height="28" rx="7" fill="#CC0018"/>
                    <text x="150" y="65" text-anchor="middle" fill="white" font-size="11" font-family="serif" font-weight="bold">GLYSOLID</text>
                    <ellipse cx="150" cy="230" rx="58" ry="88" fill="#ffeaea"/>
                    <text x="150" y="210" text-anchor="middle" fill="#CC0018" font-size="22" font-family="serif" font-weight="bold">GLY</text>
                    <text x="150" y="240" text-anchor="middle" fill="#CC0018" font-size="22" font-family="serif" font-weight="bold">SOLID</text>
                    <text x="150" y="264" text-anchor="middle" fill="#aaa" font-size="10">GLYCERIN CREAM</text>
                    <rect x="80" y="335" width="140" height="26" rx="7" fill="#CC0018" opacity=".1"/>
                    <text x="150" y="352" text-anchor="middle" fill="#CC0018" font-size="9">250 ml · Original Formula</text>
                </svg>
            </div>
            <div class="col-lg-4">
                <div class="d-flex flex-column gap-4">
                    <div class="benefit-item">
                        <div class="benefit-icon"><i class="fa fa-check"></i></div>
                        <div>
                            <h6>No Skin Irritation</h6>
                            <p>Hypoallergenic formula tested and approved for sensitive skin, babies, and allergy-prone skin.</p>
                        </div>
                    </div>
                    <div class="benefit-item">
                        <div class="benefit-icon"><i class="fa fa-star"></i></div>
                        <div>
                            <h6>Dermatologist Approved</h6>
                            <p>Clinically tested formula backed by decades of dermatological research and consumer trust.</p>
                        </div>
                    </div>
                    <div class="benefit-item">
                        <div class="benefit-icon"><i class="fa fa-heart"></i></div>
                        <div>
                            <h6>For the Whole Family</h6>
                            <p>Gentle enough for babies, effective enough for adults — one product for every skin type.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- ── How To Use ── -->
<section class="howto-section">
    <div class="container">
        <div class="text-center mb-5" style="position:relative;z-index:1">
            <span class="section-label" style="color:rgba(255,255,255,.7)">Simple Routine</span>
            <h2 class="section-title" style="color:#fff">How To Use <em style="color:rgba(255,255,255,.7)">Glysolid</em></h2>
            <div class="divider divider-center" style="background:rgba(255,255,255,.4)"></div>
            <p style="color:rgba(255,255,255,.75);max-width:500px;margin:0 auto">Follow these simple steps for maximum results and beautifully moisturized skin all day long.</p>
        </div>
        <div class="row g-4">
            <div class="col-lg-4">
                <div class="step-card">
                    <div class="step-num">01</div>
                    <i class="fa fa-tint"></i>
                    <h5>Cleanse Your Skin</h5>
                    <p>Start with clean, slightly damp skin. Gently wash and pat dry, leaving a small amount of moisture to help absorption.</p>
                </div>
            </div>
            <div class="col-lg-4">
                <div class="step-card">
                    <div class="step-num">02</div>
                    <i class="fa fa-hand-paper"></i>
                    <h5>Apply Glysolid Cream</h5>
                    <p>Take a small amount of Glysolid cream and massage it evenly onto your skin in gentle circular motions.</p>
                </div>
            </div>
            <div class="col-lg-4">
                <div class="step-card">
                    <div class="step-num">03</div>
                    <i class="fa fa-smile"></i>
                    <h5>Enjoy Soft Skin</h5>
                    <p>Allow a few moments to absorb fully. Enjoy 24-hour moisturization and visibly softer, healthier skin.</p>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- ── Products ── -->
<section class="products-section">
    <div class="container">
        <div class="text-center mb-5">
            <span class="section-label">Our Range</span>
            <h2 class="section-title">Natural <em>Glysolid</em> Products</h2>
            <div class="divider divider-center"></div>
            <p class="text-muted mx-auto" style="max-width:500px">Explore our full range of glycerin-based skincare products crafted for every need and skin type.</p>
        </div>
        <div class="row g-4">
            <div class="col-md-6 col-lg-3">
                <div class="product-card">
                    <svg viewBox="0 0 160 200" style="height:140px;display:block;margin:0 auto 16px" xmlns="http://www.w3.org/2000/svg">
                        <rect x="30" y="30" width="100" height="160" rx="16" fill="#ffeaea"/>
                        <rect x="50" y="16" width="60" height="26" rx="6" fill="#CC0018"/>
                        <text x="80" y="34" text-anchor="middle" fill="white" font-size="8" font-family="serif" font-weight="bold">GLYSOLID</text>
                        <text x="80" y="115" text-anchor="middle" fill="#CC0018" font-size="13" font-family="serif" font-weight="bold">Original</text>
                        <text x="80" y="133" text-anchor="middle" fill="#CC0018" font-size="13" font-family="serif">Cream</text>
                        <text x="80" y="152" text-anchor="middle" fill="#aaa" font-size="8">250 ml</text>
                    </svg>
                    <div class="stars">★★★★★ <span>(124)</span></div>
                    <div class="product-card h6">Original Glycerin Cream</div>
                    <div class="product-price">$14.99</div>
                    <a href="#" class="btn-add-cart">Add To Cart</a>
                </div>
            </div>
            <div class="col-md-6 col-lg-3">
                <div class="product-card">
                    <svg viewBox="0 0 160 200" style="height:140px;display:block;margin:0 auto 16px" xmlns="http://www.w3.org/2000/svg">
                        <rect x="30" y="30" width="100" height="160" rx="16" fill="#fff0f0"/>
                        <rect x="50" y="16" width="60" height="26" rx="6" fill="#CC0018"/>
                        <text x="80" y="34" text-anchor="middle" fill="white" font-size="8" font-family="serif" font-weight="bold">GLYSOLID</text>
                        <text x="80" y="115" text-anchor="middle" fill="#CC0018" font-size="13" font-family="serif" font-weight="bold">Intensive</text>
                        <text x="80" y="133" text-anchor="middle" fill="#CC0018" font-size="13" font-family="serif">Lotion</text>
                        <text x="80" y="152" text-anchor="middle" fill="#aaa" font-size="8">400 ml</text>
                    </svg>
                    <div class="stars">★★★★★ <span>(98)</span></div>
                    <div class="product-card h6">Intensive Body Lotion</div>
                    <div class="product-price">$18.99</div>
                    <a href="#" class="btn-add-cart">Add To Cart</a>
                </div>
            </div>
            <div class="col-md-6 col-lg-3">
                <div class="product-card">
                    <svg viewBox="0 0 160 200" style="height:140px;display:block;margin:0 auto 16px" xmlns="http://www.w3.org/2000/svg">
                        <rect x="35" y="50" width="90" height="140" rx="16" fill="#ffeaea"/>
                        <ellipse cx="80" cy="50" rx="45" ry="18" fill="#CC0018" opacity=".2"/>
                        <rect x="55" y="30" width="50" height="28" rx="8" fill="#CC0018"/>
                        <text x="80" y="49" text-anchor="middle" fill="white" font-size="7" font-family="serif" font-weight="bold">GLYSOLID</text>
                        <text x="80" y="120" text-anchor="middle" fill="#CC0018" font-size="12" font-family="serif" font-weight="bold">Hand</text>
                        <text x="80" y="138" text-anchor="middle" fill="#CC0018" font-size="12" font-family="serif">Cream</text>
                        <text x="80" y="158" text-anchor="middle" fill="#aaa" font-size="8">100 ml</text>
                    </svg>
                    <div class="stars">★★★★★ <span>(211)</span></div>
                    <div class="product-card h6">Glycerin Hand Cream</div>
                    <div class="product-price">$9.99</div>
                    <a href="#" class="btn-add-cart">Add To Cart</a>
                </div>
            </div>
            <div class="col-md-6 col-lg-3">
                <div class="product-card">
                    <svg viewBox="0 0 160 200" style="height:140px;display:block;margin:0 auto 16px" xmlns="http://www.w3.org/2000/svg">
                        <rect x="25" y="30" width="110" height="160" rx="16" fill="#fff5f5"/>
                        <rect x="45" y="16" width="70" height="26" rx="6" fill="#CC0018"/>
                        <text x="80" y="34" text-anchor="middle" fill="white" font-size="8" font-family="serif" font-weight="bold">GLYSOLID</text>
                        <text x="80" y="115" text-anchor="middle" fill="#CC0018" font-size="13" font-family="serif" font-weight="bold">Rose</text>
                        <text x="80" y="133" text-anchor="middle" fill="#CC0018" font-size="13" font-family="serif">Formula</text>
                        <text x="80" y="152" text-anchor="middle" fill="#aaa" font-size="8">250 ml</text>
                    </svg>
                    <div class="stars">★★★★★ <span>(76)</span></div>
                    <div class="product-card h6">Rose Glycerin Formula</div>
                    <div class="product-price">$16.99</div>
                    <a href="#" class="btn-add-cart">Add To Cart</a>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- ── Testimonial ── -->
<section class="testimonial-section">
    <div class="container">
        <div class="text-center mb-5">
            <span class="section-label">Customer Stories</span>
            <h2 class="section-title">What Customers Say <em>About Glysolid</em></h2>
            <div class="divider divider-center"></div>
        </div>
        <div class="testimonial-card" id="testi-card">
            <div class="quote-icon"><i class="fa fa-quote-left"></i></div>
            <img src="https://i.pravatar.cc/120?img=47" alt="Customer">
            <blockquote id="testi-quote">"I've been using Glysolid cream for over 15 years. My skin has never felt better — it stays hydrated all day, and even in winter my hands don't crack. There's simply no better moisturizer on the market."</blockquote>
            <p class="author-name" id="testi-name">Sarah Mitchell</p>
            <p class="author-role" id="testi-role">Loyal Customer since 2009</p>
        </div>
        <div class="testi-dots">
            <button class="testi-dot active" onclick="showTesti(0)"></button>
            <button class="testi-dot" onclick="showTesti(1)"></button>
            <button class="testi-dot" onclick="showTesti(2)"></button>
        </div>
    </div>
</section>

<!-- ── Blog ── -->
<section class="blog-section">
    <div class="container">
        <div class="text-center mb-5">
            <span class="section-label">Our Blog</span>
            <h2 class="section-title">Latest <em>Skincare</em> Articles</h2>
            <div class="divider divider-center"></div>
        </div>
        <div class="row g-4">
            <div class="col-md-6 col-lg-4">
                <div class="blog-card">
                    <svg viewBox="0 0 400 220" style="width:100%;height:200px" xmlns="http://www.w3.org/2000/svg">
                        <rect width="400" height="220" fill="#ffeaea"/>
                        <ellipse cx="200" cy="110" rx="80" ry="60" fill="rgba(204,0,24,.1)"/>
                        <text x="200" y="100" text-anchor="middle" fill="#CC0018" font-size="16" font-family="serif" font-weight="bold">Skincare Tips</text>
                        <text x="200" y="126" text-anchor="middle" fill="#CC0018" font-size="12" font-family="sans-serif">for dry skin</text>
                    </svg>
                    <div class="blog-card-body">
                        <div class="blog-meta">
                            <span><i class="fa fa-eye me-1"></i>4.2K Views</span>
                            <span><i class="fa fa-comments me-1"></i>32 Comments</span>
                        </div>
                        <a href="#" class="blog-title">5 Foods That Boost Your Skin Hydration Naturally</a>
                        <p>Discover which nutrients and foods help maintain skin moisture from the inside out, complementing your Glysolid routine.</p>
                        <a href="#" class="btn-read-more">Read More <i class="fa fa-arrow-right" style="font-size:.75rem"></i></a>
                    </div>
                </div>
            </div>
            <div class="col-md-6 col-lg-4">
                <div class="blog-card">
                    <svg viewBox="0 0 400 220" style="width:100%;height:200px" xmlns="http://www.w3.org/2000/svg">
                        <rect width="400" height="220" fill="#fff0f0"/>
                        <ellipse cx="200" cy="110" rx="80" ry="60" fill="rgba(204,0,24,.08)"/>
                        <text x="200" y="100" text-anchor="middle" fill="#CC0018" font-size="16" font-family="serif" font-weight="bold">Winter Care</text>
                        <text x="200" y="126" text-anchor="middle" fill="#CC0018" font-size="12" font-family="sans-serif">protect your skin</text>
                    </svg>
                    <div class="blog-card-body">
                        <div class="blog-meta">
                            <span><i class="fa fa-eye me-1"></i>6.8K Views</span>
                            <span><i class="fa fa-comments me-1"></i>57 Comments</span>
                        </div>
                        <a href="#" class="blog-title">How to Protect Your Skin During Cold Winter Months</a>
                        <p>Winter can be harsh on your skin. Learn the best practices and how glycerin acts as a natural barrier against the cold.</p>
                        <a href="#" class="btn-read-more">Read More <i class="fa fa-arrow-right" style="font-size:.75rem"></i></a>
                    </div>
                </div>
            </div>
            <div class="col-md-6 col-lg-4">
                <div class="blog-card">
                    <svg viewBox="0 0 400 220" style="width:100%;height:200px" xmlns="http://www.w3.org/2000/svg">
                        <rect width="400" height="220" fill="#fff5f5"/>
                        <ellipse cx="200" cy="110" rx="80" ry="60" fill="rgba(204,0,24,.08)"/>
                        <text x="200" y="100" text-anchor="middle" fill="#CC0018" font-size="16" font-family="serif" font-weight="bold">Baby Skin</text>
                        <text x="200" y="126" text-anchor="middle" fill="#CC0018" font-size="12" font-family="sans-serif">gentle care</text>
                    </svg>
                    <div class="blog-card-body">
                        <div class="blog-meta">
                            <span><i class="fa fa-eye me-1"></i>3.1K Views</span>
                            <span><i class="fa fa-comments me-1"></i>19 Comments</span>
                        </div>
                        <a href="#" class="blog-title">Why Glycerin Is the Safest Choice for Baby Skincare</a>
                        <p>Pure glycerin is gentle enough for the most sensitive skin. See why pediatricians recommend Glysolid for newborns.</p>
                        <a href="#" class="btn-read-more">Read More <i class="fa fa-arrow-right" style="font-size:.75rem"></i></a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- ── Newsletter ── -->
<section class="newsletter-section">
    <div class="container text-center">
        <span class="section-label" style="color:rgba(255,255,255,.7)">Stay Updated</span>
        <h2 class="section-title" style="color:#fff;margin-top:8px">Subscribe &amp; Get <em style="color:rgba(255,255,255,.7)">30% Off</em></h2>
        <p style="color:rgba(255,255,255,.8);margin-top:12px">Subscribe now to receive exclusive deals, skincare tips, and early access to new Glysolid products.</p>
        <div class="newsletter-input-wrap">
            <input type="email" placeholder="Enter your email address…">
            <button>Subscribe</button>
        </div>
    </div>
</section>
`,
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home { }
