from django.db import models

class Employee(models.Model):

    employee_name = models.CharField(
        max_length=100
    )

    employee_id = models.CharField(
        max_length=20,
        unique=True
    )

    email = models.EmailField()

    sector = models.CharField(
        max_length=100
    )

    address = models.TextField()

    salary = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    progress = models.IntegerField(
        default=0
    )

    def __str__(self):
        return self.employee_name