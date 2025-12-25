using Microsoft.AspNetCore.Mvc;

namespace GymFitManager.PL.WEB.Controllers
{
    public class InicioController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
