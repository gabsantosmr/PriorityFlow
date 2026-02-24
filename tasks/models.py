from django.db import models

class Task(models.Model):
    texto = models.CharField(max_length=200)
    importante = models.BooleanField(default=False)
    urgente = models.BooleanField(default=False)
    prioridade = models.IntegerField(default=4)
    concluida = models.BooleanField(default=False)

    def save(self, *args, **kwargs):
        # A mesma lógica do seu JS, mas agora blindada no Back-End!
        if self.urgente and self.importante:
            self.prioridade = 1
        elif not self.urgente and self.importante:
            self.prioridade = 2
        elif self.urgente and not self.importante:
            self.prioridade = 3
        else:
            self.prioridade = 4
        super().save(*args, **kwargs)