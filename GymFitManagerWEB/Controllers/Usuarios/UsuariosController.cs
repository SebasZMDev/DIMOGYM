using Microsoft.AspNetCore.Mvc;

namespace GymFitManager.PL.WEB.Controllers.Usuarios
{
    [Route("Usuarios")]
    public class UsuariosController : Controller
    {
        [HttpGet("Index")]
        public IActionResult Index()
        {
            return View();
        }
    }
}
