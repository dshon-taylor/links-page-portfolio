A+FCU Employee Links Page

Link Objects have 5 Properties

1. name - Name of the link that is displayed on the webpage
2. url - url that user is redirected to after clicking
3. linkTypes - an array that specifies the category/categories that the link belongs to. The Filters on the webpage use this to filter & display links that match the requested linkTypes
    a. for now, the strings within the array should evaluate to either 'lending', 'retail', and/or 'hr'
    b. We may want to expand on that in the future
4. related - an array that has a list of words/phrases related to the link. These are used to help enhance the search functionality. Search will look for the entered input within the link name, url, and related properties.
5. addInfo - a string that will display as an info icon next to the link on the webpage. There shouldn't be an add-info next to every URL, but it is useful if context needs to be given. 