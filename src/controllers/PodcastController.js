import fileService from "../token/fileService.js";

import Podcast from "../modele/Podcast.js";
class PodcastController {

    async CreatePodcast(req, res){
        try {
            const {title, description, cover, audioUrl, duration,userId } = req.body;

            const newPodcast = await Podcast.create({
                  title, description, cover, audioUrl, duration,userId 
              })
              res.status(200).json(newPodcast)
        } catch (error) {
            res.status(500).json("Ошибка при добавлении подкаста: " + error)
        }
    }
    async getPodcast(req, res) {
        try {
          const podcast = await Podcast.find();
          res.json(podcast);
          console.log(podcast);
        } catch (error) {
          console.log("ошибка при получении подкаста:" + error);
          res.status(500).json("Ошибка при получении подкаста: " + error)
        }
      }

      async getone(req, res){
        try {
           const {id}= req.params
           const podcast = await Podcast.findById(id)
           res.json(podcast)
        } catch (error) {
          
        }
      }
      async addPodcast(req, res) {
        try {
          let  fileName = null;
          console.log(req.files.image);
          if (req.files && req.files.image) {
              fileName  =   await  fileService.saveFile(req.files.image)
              if(!fileName){
                  return res.send("Ошибка при добавлении файла "  , fileName )
                 }
          }
    
          const {  title, description, cover, audioUrl, duration,userId } = req.body
          const newPodcast = await Podcast.create({
            title, description, cover, audioUrl, duration, userId,  image: fileName
          })
    
          res.send("подкаст успешно добавлен")
    
        } catch (error) {
          console.log("" + error);
          res.status(500).json("Ошибка при добавлении подкаста: " + error)
        }
      }

      async patchPodcast(req, res) {
        try {
          const { id } = req.params
    
          const {  title, description, cover, audioUrl, duration,userId }  = req.body;
    
          const UpdatePodcast = await Podcast.findByIdAndUpdate(id, {
              title, description, cover, audioUrl, duration,userId 
          });
    
          if (!UpdatePodcast) {
            return res.status(404).send("Такого подкаста не существует!")
          }
    
          res.send("Данные успешно изменены!")
        } catch (error) {
          console.log("Ошибка, не удалось выполнить команду!" + error);
          res.status(500).send("Ошибка, не удалось выполнить команду!")
        }
      }

      async putPodsact(req, res) {
        try {
          const { id } = req.params
          const {title, description, cover, audioUrl, duration,userId } = req.body;
    
          const UpdatePodcast = await Podcast.findByIdAndUpdate(id, {
            title, description, cover, audioUrl, duration,userId
          });

          if (!UpdatePodcast) {
            return res.status(404).send("Такого подкаста не существует!")
          }

          res.send("Данные успешно изменены!")
    
        } catch (error) {
          console.log("" + error);
          res.status(500).send("Ошибка, не удалось выполнить команду!")
    
    
        }
      }
      async deletePodcast(req, res) {
        try {
          const { id } = req.params
          console.log(id);
    
          const podcast = await  Podcast.findByIdAndDelete(id)

          if (!podcast) {
            return res.status(404).send("Такого подкаста не существует!")
          }

          res.send("подкаст успешно удален")
    
        } catch (error) {
          console.log("ошибка при удалении подкаста:" + error);
          res.status(500).send("Ошибка при удалении подкаста")
    
        }
      }

    


}

export default new PodcastController();
