using GymFitManager.BL.BC;
using GymFitManager.BL.BE;
using GymFitManager.DL.DALC;

namespace GymFitManager.PL.WEB.Models
{
    public class UsuarioModel
    {
        private UsuarioBC UsuarioBC = new UsuarioBC();

        public UsuarioLoginDTO ValidarAcceso(string correo, string claveIngresada)
        {
            return UsuarioBC.ValidarAcceso(correo, claveIngresada);
        }
    }
}
