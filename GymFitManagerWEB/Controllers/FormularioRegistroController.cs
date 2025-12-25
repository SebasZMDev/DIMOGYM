using GymFitManager.BL.BE;
using GymFitManager.PL.WEB.Controllers.Utils;
using GymFitManager.PL.WEB.Models;
using Microsoft.AspNetCore.Mvc;

namespace GymFitManager.PL.WEB.Controllers
{
    public class FormularioRegistroController : Controller
    {
        private readonly SocioModel _socioModel;

        public FormularioRegistroController()
        {
            _socioModel = new SocioModel();
        }

        public IActionResult Index()
        {
            return View("~/Views/Formulario/FormularioRegistro.cshtml");
        }


        [HttpPost]
        public IActionResult RegistrarSocio([FromBody] RegistroCompletoDTO dto)
        {
            try
            {
                string passwordPlano = dto.ClaveHash;

                string salt = Utilidad.GenerarSalt();

                string hash = Utilidad.ComputeHash(passwordPlano, salt);

                dto.ClaveHash = hash; 
                dto.Salt = salt;      

                int idSocio = _socioModel.RegistarSocio(dto);
                if (idSocio > 0)
                {
                    return Json(new
                    {
                        success = true,
                        message = "Socio Registrado Correctamente",
                        idSocio = idSocio
                    });
                }
                else
                {
                    return Json(new
                    {
                        success = false,
                        message = "No se pudo generar el ID del socio"
                    });
                }
            } catch (Exception ex) 
            {
                return Json(new
                {
                    succes = false,
                    message = ex.Message
                });
            }
        }



    }
}
