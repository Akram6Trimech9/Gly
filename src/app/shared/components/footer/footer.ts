import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  template: `<!-- ── Footer ── -->
<footer class="footer">
    <div class="container">
        <div class="row g-5">
            <div class="col-md-6 col-lg-3">
                <div class="footer-brand">
                    <span>GLYSOLID</span>
                </div>
                <p>Trusted by families worldwide for over 50 years. Pure glycerin skincare that nourishes, protects, and rejuvenates every skin type.</p>
                <div class="social-links">
                    <a href="#" class="social-btn"><i class="fab fa-twitter"></i></a>
                    <a href="#" class="social-btn"><i class="fab fa-facebook-f"></i></a>
                    <a href="#" class="social-btn"><i class="fab fa-instagram"></i></a>
                    <a href="#" class="social-btn"><i class="fab fa-linkedin-in"></i></a>
                </div>
            </div>
            <div class="col-md-6 col-lg-3">
                <h6>Get In Touch</h6>
                <div class="footer-contact">
                    <p><i class="fa fa-map-marker-alt"></i>123 Street, New York, USA</p>
                    <p><i class="fa fa-phone-alt"></i>+012 345 67890</p>
                    <p><i class="fa fa-envelope"></i>info@glysolid.com</p>
                </div>
            </div>
            <div class="col-md-6 col-lg-3">
                <h6>Our Products</h6>
                <div class="footer-links">
                    <a href="#">Original Glycerin Cream</a>
                    <a href="#">Intensive Body Lotion</a>
                    <a href="#">Glycerin Hand Cream</a>
                    <a href="#">Rose Glycerin Formula</a>
                    <a href="#">Baby Glycerin Cream</a>
                </div>
            </div>
            <div class="col-md-6 col-lg-3">
                <h6>Quick Links</h6>
                <div class="footer-links">
                    <a href="#">About Us</a>
                    <a href="#">Contact Us</a>
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms &amp; Conditions</a>
                    <a href="#">Careers</a>
                </div>
            </div>
        </div>
        <div class="footer-bottom">
            <span>&copy; 2026 <a href="#">Glysolid</a>. All Rights Reserved.</span>
            <div class="footer-bottom-links">
                <a href="#">Home</a>
                <a href="#">Cookies</a>
                <a href="#">Help</a>
                <a href="#">FAQs</a>
            </div>
        </div>
    </div>
</footer>`,
  styleUrl: './footer.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer { }
