using Microsoft.AspNetCore.Mvc;

namespace GymFitManager.PL.WEB.Controllers
{
    public class LandingController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
