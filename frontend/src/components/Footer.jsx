import './footer.css'

export default function Footer(){
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="brand">Swadeshi for Atmanirbhar Bharat</div>
        <div className="cols">
          <div>
            <h4>Focus</h4>
            <ul>
              <li>Agriculture</li>
              <li>FoodTech</li>
              <li>Rural Development</li>
            </ul>
          </div>
          <div>
            <h4>Resources</h4>
            <ul>
              <li>Training</li>
              <li>
                <a
                  className="btn-link"
                  href="https://chat.whatsapp.com/CeCUIxytHrQEFuhhqlwppU?mode=ems_wa_t"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Community
                </a>
              </li>
              <li>Schemes</li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>support@swadeshi.example</li>
              <li>+91-00000-00000</li>
            </ul>
          </div>
        </div>
        <p className="copy">© {new Date().getFullYear()} Swadeshi. All rights reserved.</p>
      </div>
    </footer>
  )
}

