using GymFitManager.PL.WEB.Models;
using Microsoft.AspNetCore.Mvc;

namespace GymFitManager.PL.WEB.Controllers.Utils
{
    public class UtilsController : Controller
    {
        public IActionResult ListarTiposDocumento()
        {
            UtilsModel utilsModel = new UtilsModel();
            var lista = utilsModel.ListarTiposDocumento();
            return Json(lista);
        }

        public IActionResult ListarSexo()
        {
            UtilsModel utilsModel = new UtilsModel();
            var lista = utilsModel.ListarSexo();
            return Json(lista);
        }
        public IActionResult ListarMetodoPago()
        {
            UtilsModel utilsModel = new UtilsModel();
            var lista = utilsModel.ListarMetodoPago();
            return Json(lista);
        }
        public IActionResult ListarMembresias()
        {
            UtilsModel utilsModel = new UtilsModel();
            var lista = utilsModel.ListarMembresias();
            return Json(lista);
        }
    }
}
