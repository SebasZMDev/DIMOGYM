using GymFitManager.BL.BE;
using GymFitManager.DL.DALC;


namespace GymFitManager.BL.BC
{
    public class SocioBC
    {
        private SocioDALC SocioDALC = new SocioDALC();
        public int RegistarSocio(RegistroCompletoDTO dto)
        {
            return SocioDALC.RegistarSocio(dto);
        }
        public int Insertar(SocioBE socio)
        {
            return SocioDALC.Insertar(socio);
        }
        public List<SocioBE> Listar()
        {
            return SocioDALC.Listar();
        }
        public SocioBE Obtener(int idSocio)
        {
            return SocioDALC.Obtener(idSocio);
        }
        public bool Actualizar(SocioBE socio)
        {
            return SocioDALC.Actualizar(socio);
        }
        public bool Eliminar(int idSocio)
        {
            return SocioDALC.Eliminar(idSocio);
        }

    }
}
