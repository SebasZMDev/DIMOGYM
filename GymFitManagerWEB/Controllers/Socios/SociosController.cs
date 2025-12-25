using GymFitManager.PL.WEB.Models;
using Microsoft.AspNetCore.Mvc;

namespace GymFitManager.PL.WEB.Controllers.Socios
{
    [Route("Socios")]
    public class SociosController : Controller
    {
        [Route("")]         
        [Route("Index")]
        public IActionResult Index()
        {

            return View("~/Views/Socios/Socios.cshtml");
        }
        [HttpGet("ListarSocios")]
        public IActionResult ListarSocios()
        {
            SocioModel socioModel = new SocioModel();
            var lista = socioModel.Listar();
            return Json(lista);
        }

       /* public IActionResult RegistrarSocio()
        {

        }
       */
    }
}
